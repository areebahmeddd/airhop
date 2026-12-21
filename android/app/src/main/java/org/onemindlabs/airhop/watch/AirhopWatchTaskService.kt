// Runs the "Airhop.WatchPanic" headless task for a watch's panic request.
//
// A plain started service: Play services' binding to the listener counts the
// app as foreground, so the start is allowed, while a foreground service start
// from the background would be refused (the Data Layer is not an exemption).
package org.onemindlabs.airhop.watch

import android.content.Context
import android.content.Intent
import android.util.Log
import com.facebook.react.HeadlessJsTaskService
import com.facebook.react.bridge.Arguments
import com.facebook.react.jstasks.HeadlessJsTaskConfig

private const val TAG = "AirhopWatchTaskService"

// Must match TASK_KEY in src/services/watch-link.ts.
private const val TASK_KEY = "Airhop.WatchPanic"

// Counted from when JS is up; a wipe still running by then has stalled.
private const val TASK_TIMEOUT_MS = 60_000L

class AirhopWatchTaskService : HeadlessJsTaskService() {

    // Allowed in the foreground: a request may land with the app on screen.
    override fun getTaskConfig(intent: Intent?): HeadlessJsTaskConfig =
        HeadlessJsTaskConfig(TASK_KEY, Arguments.createMap(), TASK_TIMEOUT_MS, true)

    // A redelivered start follows a process death, which took the request with it.
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (flags and START_FLAG_REDELIVERY != 0) {
            stopSelf(startId)
            return START_NOT_STICKY
        }
        return super.onStartCommand(intent, flags, startId)
    }

    companion object {
        // False when Android refuses the start, so the watch asks for the app.
        fun start(context: Context): Boolean =
            try {
                context.startService(Intent(context, AirhopWatchTaskService::class.java))
                // After the start: only onDestroy releases it, which a refused
                // start never reaches.
                HeadlessJsTaskService.acquireWakeLockNow(context)
                true
            } catch (e: IllegalStateException) {
                Log.w(TAG, "Not allowed to start from the background right now")
                false
            }
    }
}
