// Registers AirhopTorModule with the React Native bridge.
package org.onemindlabs.airhop.tor

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

class AirhopTorPackage : ReactPackage {

    // Registered unconditionally, even on a build where libarti_airhop.so is
    // missing for this ABI. The module then reports a stopped client
    // (ArtiNative.isAvailable), so the Tor toggle can explain itself instead of
    // the app crashing.
    @Suppress("OVERRIDE_DEPRECATION")
    override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> =
        listOf(AirhopTorModule(reactContext))

    @Suppress("OVERRIDE_DEPRECATION")
    override fun createViewManagers(
        reactContext: ReactApplicationContext,
    ): List<ViewManager<*, *>> = emptyList()
}
