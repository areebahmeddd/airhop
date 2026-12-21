// The phone's end of the Wear OS Data Layer. Carries the state to the watch and
// holds its panic request until JS takes it, reading neither.
package org.onemindlabs.airhop.watch

import android.os.SystemClock
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.android.gms.common.ConnectionResult
import com.google.android.gms.common.GoogleApiAvailability
import com.google.android.gms.common.api.AvailabilityException
import com.google.android.gms.wearable.DataClient
import com.google.android.gms.wearable.PutDataMapRequest
import com.google.android.gms.wearable.Wearable
import java.util.concurrent.atomic.AtomicReference

private class PendingRequest(val id: String, val receivedAt: Long)

class AirhopWatchModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "AirhopWatch"

    // Checked once per runtime: a phone without Play services or a Wear OS
    // companion app has no Data Layer, and every write would fail.
    @Volatile private var linkChecked = false

    @ReactMethod
    fun setState(json: String, promise: Promise) {
        val client = Wearable.getDataClient(reactContext)
        if (linkChecked) {
            putState(client, json, promise)
            return
        }
        GoogleApiAvailability.getInstance()
            .checkApiAvailability(client)
            .addOnSuccessListener {
                linkChecked = true
                putState(client, json, promise)
            }
            .addOnFailureListener { e ->
                val code = (e as? AvailabilityException)?.getConnectionResult(client)?.errorCode
                if (code == ConnectionResult.SERVICE_UPDATING) {
                    promise.reject("SEND_FAILED", "Google Play services is updating")
                } else {
                    promise.reject("UNSUPPORTED", "No Wear OS Data Layer on this phone")
                }
            }
    }

    private fun putState(client: DataClient, json: String, promise: Promise) {
        val request =
            PutDataMapRequest.create(WatchLink.STATE_PATH)
                .apply { dataMap.putString(WatchLink.STATE_KEY, json) }
                .asPutDataRequest()
                // A batched sync could hold a panic answer for minutes.
                .setUrgent()
        client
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

    // Required by NativeEventEmitter. Android emits nothing: a request runs the
    // Airhop.WatchPanic headless task.
    @ReactMethod fun addListener(@Suppress("UNUSED_PARAMETER") eventName: String) {}

    @ReactMethod fun removeListeners(@Suppress("UNUSED_PARAMETER") count: Double) {}

    companion object {
        // Process-wide: the listener service receives a request before any module
        // or JS runtime exists. One slot, so a second request replaces the first.
        private val pendingRequest = AtomicReference<PendingRequest?>(null)

        internal fun offerPanicRequest(id: String) {
            pendingRequest.set(PendingRequest(id, SystemClock.elapsedRealtime()))
        }

        // For a request no task will answer, which the watch already reported
        // undelivered.
        internal fun withdrawPanicRequest(id: String) {
            pendingRequest.updateAndGet { if (it?.id == id) null else it }
        }

        // A request is never queued: one JS has not taken in time is dropped.
        private fun takeFreshRequest(): String? {
            val request = pendingRequest.getAndSet(null) ?: return null
            val age = SystemClock.elapsedRealtime() - request.receivedAt
            return if (age <= WatchLink.REQUEST_TTL_MS) request.id else null
        }
    }
}
