package org.onemindlabs.airhop

import android.os.Build
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import expo.modules.ReactActivityDelegateWrapper

class MainActivity : ReactActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        // Before onCreate, as expo-splash-screen requires: the theme colors the
        // background, status bar and navigation bar.
        setTheme(R.style.AppTheme)
        super.onCreate(null)

        // Keep the open conversation out of the app switcher, which otherwise shows
        // a screenshot of the last frame. Android draws the icon instead. Android
        // 12 and 12L have no such switch, so the snapshot stays there.
        //
        // An overlay on onPause would also dim the screen behind every permission
        // dialog, which pauses the activity without the user having left.
        // FLAG_SECURE would also block the ordinary screenshots Airhop answers with
        // a notice.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            setRecentsScreenshotEnabled(false)
        }
    }

    override fun getMainComponentName(): String = "main"

    override fun createReactActivityDelegate(): ReactActivityDelegate =
        ReactActivityDelegateWrapper(
            this,
            object : DefaultReactActivityDelegate(this, mainComponentName) {},
        )
}
