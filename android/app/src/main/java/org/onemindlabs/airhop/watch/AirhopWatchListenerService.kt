// Receives a panic request from Airhop on the watch, whether or not the app is
// running: Google Play services binds this service for the message, starting
// the process if it has to.
//
// Only Airhop with the same package name and signing key on a paired watch can
// reach it, and only through Play services, which WearableListenerService
// checks for on every call.
package org.onemindlabs.airhop.watch

import com.google.android.gms.tasks.Task
import com.google.android.gms.tasks.Tasks
import com.google.android.gms.wearable.WearableListenerService

class AirhopWatchListenerService : WearableListenerService() {

    override fun onRequest(nodeId: String, path: String, request: ByteArray): Task<ByteArray>? {
        if (path != WatchLink.PANIC_PATH) return null
        val id = WatchLink.requestId(request) ?: return Tasks.forResult(WatchLink.ACK_NOT_DELIVERED)
        // Offered before the task starts, since a warm JS runtime may take it
        // the moment the task runs.
        AirhopWatchModule.offerPanicRequest(id)
        if (AirhopWatchTaskService.start(this)) {
            return Tasks.forResult(WatchLink.ACK_DELIVERED)
        }
        AirhopWatchModule.withdrawPanicRequest(id)
        return Tasks.forResult(WatchLink.ACK_NOT_DELIVERED)
    }
}
