// Gets the JS runtime up for a watch's panic request and hands off to the
// "Airhop.WatchPanic" headless task (src/services/watch-link.ts), which
// decides whether to wipe and sends the answer back.
//
// A plain started service, not a foreground one. Play services is bound to
// AirhopWatchListenerService while it calls this, which counts the app as in
// the foreground, so the start is allowed without a notification; the Data
// Layer is not among Android 12's exemptions for starting a foreground service
// from the background, so promoting would fail exactly when it matters.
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

// Counted from when JS is up and the task starts, so it covers the wipe; a task
// still running at this point has stalled.
private const val TASK_TIMEOUT_MS = 60_000L

class AirhopWatchTaskService : HeadlessJsTaskService() {

    // isAllowedInForeground: the request may land while the app is on screen,
    // and is answered there through the same task.
    override fun getTaskConfig(intent: Intent?): HeadlessJsTaskConfig =
        HeadlessJsTaskConfig(TASK_KEY, Arguments.createMap(), TASK_TIMEOUT_MS, true)

    // A start Android redelivers after the process died: the request lived in
    // that process and died with it, so this boots no JS for nothing.
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (flags and START_FLAG_REDELIVERY != 0) {
            stopSelf(startId)
            return START_NOT_STICKY
        }
        return super.onStartCommand(intent, flags, startId)
    }

    companion object {
        // False when Android refuses the start, so the watch is told to open
        // the app rather than wait for an answer that cannot come.
        fun start(context: Context): Boolean =
            try {
                context.startService(Intent(context, AirhopWatchTaskService::class.java))
                // After the start, not before: a refused start never reaches
                // onDestroy, the only place this lock is released.
                HeadlessJsTaskService.acquireWakeLockNow(context)
                true
            } catch (e: IllegalStateException) {
                Log.w(TAG, "Not allowed to start from the background right now")
                false
            }
    }
}
