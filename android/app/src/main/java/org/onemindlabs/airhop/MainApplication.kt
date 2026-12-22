package org.onemindlabs.airhop

import android.app.Application
import android.content.res.Configuration
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.common.ReleaseLevel
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint
import expo.modules.ApplicationLifecycleDispatcher
import expo.modules.ExpoReactHostFactory
import org.onemindlabs.airhop.app.AirhopAppPackage
import org.onemindlabs.airhop.ble.AirhopBLEPackage
import org.onemindlabs.airhop.lan.AirhopLANPackage
import org.onemindlabs.airhop.tor.AirhopTorPackage
import org.onemindlabs.airhop.tor.AirhopTorProxy
import org.onemindlabs.airhop.video.AirhopVideoPackage
import org.onemindlabs.airhop.voice.AirhopVoicePackage
import org.onemindlabs.airhop.watch.AirhopWatchPackage
import org.onemindlabs.airhop.wifi.AirhopWiFiPackage

class MainApplication : Application(), ReactApplication {

    override val reactHost: ReactHost by lazy {
        ExpoReactHostFactory.getDefaultReactHost(
            context = applicationContext,
            packageList =
                // These reach JS through the New Architecture's interop layer, which
                // still reads the ReactPackage overrides each one suppresses a
                // deprecation on, until the modules move to Codegen.
                PackageList(this).packages.apply {
                    add(AirhopBLEPackage())
                    add(AirhopWiFiPackage())
                    add(AirhopLANPackage())
                    add(AirhopVoicePackage())
                    add(AirhopVideoPackage())
                    add(AirhopTorPackage())
                    add(AirhopAppPackage())
                    add(AirhopWatchPackage())
                },
        )
    }

    override fun onCreate() {
        super.onCreate()
        // Before loadReactNative: a factory installed after React Native has built
        // its first client applies to nothing (see AirhopTorProxy.install).
        // Installing routes nothing through Tor by itself; the default is a direct
        // connection.
        AirhopTorProxy.install(this)
        DefaultNewArchitectureEntryPoint.releaseLevel =
            try {
                ReleaseLevel.valueOf(BuildConfig.REACT_NATIVE_RELEASE_LEVEL.uppercase())
            } catch (e: IllegalArgumentException) {
                ReleaseLevel.STABLE
            }
        loadReactNative(this)
        ApplicationLifecycleDispatcher.onApplicationCreate(this)
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        ApplicationLifecycleDispatcher.onConfigurationChanged(this, newConfig)
    }
}
