// Receives a watch's panic request, starting the process if it has to. Only
// Airhop with the same package and signing key can reach it, through Play
// services, which WearableListenerService checks on every call.
package org.onemindlabs.airhop.watch

import com.google.android.gms.tasks.Task
import com.google.android.gms.tasks.Tasks
import com.google.android.gms.wearable.WearableListenerService

class AirhopWatchListenerService : WearableListenerService() {

    override fun onRequest(nodeId: String, path: String, request: ByteArray): Task<ByteArray>? {
        if (path != WatchLink.PANIC_PATH) return null
        val id = WatchLink.requestId(request) ?: return Tasks.forResult(WatchLink.ACK_NOT_DELIVERED)
        // Before the start: a warm JS runtime takes it as soon as the task runs.
        AirhopWatchModule.offerPanicRequest(id)
        if (AirhopWatchTaskService.start(this)) {
            return Tasks.forResult(WatchLink.ACK_DELIVERED)
        }
        AirhopWatchModule.withdrawPanicRequest(id)
        return Tasks.forResult(WatchLink.ACK_NOT_DELIVERED)
    }
}
