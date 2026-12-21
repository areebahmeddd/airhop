// AirhopWatchModule: the phone's end of the Wear OS Data Layer.
//
// Carries the state string src/services/watch-link.ts builds down to the watch
// and holds the panic request AirhopWatchListenerService received until JS
// takes it. Reads neither: the payload is opaque here, and whether a request is
// honored is decided in TypeScript.
package org.onemindlabs.airhop.watch

import android.os.SystemClock
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.android.gms.common.ConnectionResult
import com.google.android.gms.common.GoogleApiAvailability
import com.google.android.gms.wearable.PutDataMapRequest
import com.google.android.gms.wearable.Wearable
import java.util.concurrent.atomic.AtomicReference

private class PendingRequest(val id: String, val receivedAt: Long)

class AirhopWatchModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "AirhopWatch"

    // Nothing is logged on failure: with no Wear OS app on the phone every push
    // fails the same way, and JS already retries on the next one.
    @ReactMethod
    fun setState(json: String, promise: Promise) {
        val availability = GoogleApiAvailability.getInstance()
        if (availability.isGooglePlayServicesAvailable(reactContext) != ConnectionResult.SUCCESS) {
            promise.reject("UNSUPPORTED", "Google Play services unavailable")
            return
        }
        val request =
            PutDataMapRequest.create(WatchLink.STATE_PATH)
                .apply { dataMap.putString(WatchLink.STATE_KEY, json) }
                .asPutDataRequest()
                // Urgent: a count or a panic answer that waits for the next
                // batched sync is stale by the time it lands.
                .setUrgent()
        Wearable.getDataClient(reactContext)
            .putDataItem(request)
            .addOnSuccessListener { promise.resolve(null) }
            .addOnFailureListener { e -> promise.reject("SEND_FAILED", e.message, e) }
    }

    @ReactMethod
    fun takePanicRequest(promise: Promise) {
        promise.resolve(takeFreshRequest())
    }

    // The headless task, not this call, holds the process while JS answers.
    @ReactMethod
    fun endPanicRequest(promise: Promise) {
        promise.resolve(null)
    }

    // ---- Required NativeEventEmitter contract ----

    @ReactMethod
    fun addListener(@Suppress("UNUSED_PARAMETER") eventName: String) {
        // Android emits nothing: a request runs the Airhop.WatchPanic headless task.
    }

    @ReactMethod
    fun removeListeners(@Suppress("UNUSED_PARAMETER") count: Double) {
        // Android emits nothing: a request runs the Airhop.WatchPanic headless task.
    }

    companion object {
        // Process-wide, since the listener service receives the request with no
        // module, and often no JS runtime, in existence yet. One slot: a second
        // request before the first is answered replaces it, and the first
        // watch's wait times out into "Could not confirm".
        private val pendingRequest = AtomicReference<PendingRequest?>(null)

        internal fun offerPanicRequest(id: String) {
            pendingRequest.set(PendingRequest(id, SystemClock.elapsedRealtime()))
        }

        // Withdraws a request no task will answer, so a later launch does not
        // act on one the watch has already reported as undelivered.
        internal fun withdrawPanicRequest(id: String) {
            pendingRequest.updateAndGet { if (it?.id == id) null else it }
        }

        // A request is never queued: one JS did not take in time is dropped,
        // so a stalled start cannot wipe the phone long after the watch gave up.
        private fun takeFreshRequest(): String? {
            val request = pendingRequest.getAndSet(null) ?: return null
            val age = SystemClock.elapsedRealtime() - request.receivedAt
            return if (age <= WatchLink.REQUEST_TTL_MS) request.id else null
        }
    }
}
