package com.raga.app

import com.getcapacitor.BridgeActivity
import com.raga.app.plugins.RagaScannerPlugin
import android.os.Bundle

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(RagaScannerPlugin::class.java)
        super.onCreate(savedInstanceState)
    }
}
