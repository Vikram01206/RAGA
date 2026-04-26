package com.raga.app.plugins

import android.app.Activity
import android.content.Intent
import android.net.Uri
import androidx.activity.result.ActivityResult
import androidx.documentfile.provider.DocumentFile
import com.getcapacitor.*
import com.getcapacitor.annotation.ActivityCallback
import com.getcapacitor.annotation.CapacitorPlugin
import org.json.JSONArray
import org.json.JSONObject

@CapacitorPlugin(name = "RagaScanner")
class RagaScannerPlugin : Plugin() {

    private val AUDIO_EXTENSIONS = setOf(
        "mp3", "wav", "flac", "aac", "m4a", "ogg", "opus", "wma"
    )

    // ── OPEN FOLDER PICKER ──
    @PluginMethod
    fun openFolderPicker(call: PluginCall) {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).apply {
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            addFlags(Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
        }
        startActivityForResult(call, intent, "handleFolderResult")
    }

    @ActivityCallback
    private fun handleFolderResult(call: PluginCall?, result: ActivityResult) {
        if (call == null) return
        if (result.resultCode != Activity.RESULT_OK) {
            call.reject("Folder selection cancelled")
            return
        }
        val uri = result.data?.data ?: run {
            call.reject("No URI returned")
            return
        }
        
        // Persist permission across reboots
        val flags = Intent.FLAG_GRANT_READ_URI_PERMISSION
        context.contentResolver.takePersistableUriPermission(uri, flags)

        val ret = JSObject()
        ret.put("uri", uri.toString())
        call.resolve(ret)
    }

    // ── SCAN FOLDER ──
    @PluginMethod
    fun scanFolder(call: PluginCall) {
        val uriString = call.getString("uri") ?: run {
            call.reject("No URI provided")
            return
        }

        Thread {
            try {
                val uri = Uri.parse(uriString)
                val rootDoc = DocumentFile.fromTreeUri(context, uri) ?: run {
                    call.reject("Cannot access folder")
                    return@Thread
                }

                // Recursive scan
                val allSongs = mutableListOf<JSObject>()
                scanDocumentFile(rootDoc, allSongs)

                // Group by parent folder
                val folderMap = LinkedHashMap<String, MutableList<JSObject>>()
                for (song in allSongs) {
                    val folder = song.getString("folderName") ?: "Unknown"
                    folderMap.getOrPut(folder) { mutableListOf() }.add(song)
                }

                // Build result
                val foldersArray = JSArray()
                for ((folderName, songs) in folderMap) {
                    val folderObj = JSObject()
                    folderObj.put("folderName", folderName)
                    folderObj.put("songCount", songs.size)
                    val songsArray = JSArray()
                    songs.forEach { songsArray.put(it) }
                    folderObj.put("songs", songsArray)
                    foldersArray.put(folderObj)
                }

                val result = JSObject()
                result.put("folders", foldersArray)
                result.put("totalSongs", allSongs.size)
                call.resolve(result)

            } catch (e: Exception) {
                call.reject("Scan failed: ${e.message}")
            }
        }.start()
    }

    // ── RECURSIVE SCAN ──
    private fun scanDocumentFile(
        dir: DocumentFile,
        songs: MutableList<JSObject>,
        depth: Int = 0
    ) {
        if (depth > 8) return
        if (!dir.isDirectory) return

        val children = dir.listFiles()
        for (child in children) {
            when {
                child.isDirectory -> scanDocumentFile(child, songs, depth + 1)
                child.isFile -> {
                    val name = child.name ?: continue
                    val ext = name.substringAfterLast('.', "").lowercase()
                    if (ext in AUDIO_EXTENSIONS) {
                        val song = JSObject()
                        song.put("name", name.substringBeforeLast('.'))
                        song.put("fileName", name)
                        song.put("uri", child.uri.toString())
                        song.put("folderName", dir.name ?: "Unknown")
                        song.put("size", child.length())
                        song.put("lastModified", child.lastModified())
                        song.put("extension", ext)
                        songs.add(song)
                    }
                }
            }
        }
    }

    // ── CHECK PERSISTED URI ──
    @PluginMethod
    fun checkPersistedUri(call: PluginCall) {
        val persistedUris = context.contentResolver.persistedUriPermissions
        val result = JSObject()
        if (persistedUris.isNotEmpty()) {
            result.put("hasUri", true)
            result.put("uri", persistedUris[0].uri.toString())
        } else {
            result.put("hasUri", false)
        }
        call.resolve(result)
    }

    // ── RELEASE PERMISSIONS ──
    @PluginMethod
    fun releasePermissions(call: PluginCall) {
        val uriString = call.getString("uri") ?: run { call.resolve(); return }
        try {
            val uri = Uri.parse(uriString)
            val flags = Intent.FLAG_GRANT_READ_URI_PERMISSION
            context.contentResolver.releasePersistableUriPermission(uri, flags)
        } catch (e: Exception) { /* ignore */ }
        call.resolve()
    }
}
