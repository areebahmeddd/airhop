// The app's state: the phone's latest, whether the phone is in reach, and where
// a panic request stands. A ViewModel so a request in flight survives the
// activity being recreated, for a font size or language change.
package org.onemindlabs.airhop.wear

import android.app.Application
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.google.android.gms.common.api.ApiException
import com.google.android.gms.wearable.CapabilityClient
import com.google.android.gms.wearable.CapabilityInfo
import com.google.android.gms.wearable.DataClient
import com.google.android.gms.wearable.DataEventBuffer
import com.google.android.gms.wearable.Wearable
import com.google.android.gms.wearable.WearableStatusCodes
import java.util.UUID
import kotlinx.coroutines.Job
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeout

// A request the phone has not acknowledged by now may still have reached it, so
// the watch cannot say either way.
private const val SEND_TIMEOUT_MS = 15_000L

// The phone drops a request it has not taken within 90 s.
private const val ANSWER_TIMEOUT_MS = 90_000L

class WatchModel(app: Application) :
    AndroidViewModel(app),
    DataClient.OnDataChangedListener,
    CapabilityClient.OnCapabilityChangedListener {

    private val dataClient = Wearable.getDataClient(app)
    private val capabilityClient = Wearable.getCapabilityClient(app)
    private var answerTimeout: Job? = null
    private var phoneNode: String? = null
    // The last request sent, whose answer may still land after the watch gave up.
    private var request: String? = null

    var state by mutableStateOf<WatchState?>(null)
        private set

    // False until the first read, so the screen does not flash "Open Airhop on
    // your phone" before the stored state arrives.
    var loaded by mutableStateOf(false)
        private set

    // Null until the first capability answer, so the screen does not flash
    // "Phone not connected" while it is still being asked.
    var phoneReachable by mutableStateOf<Boolean?>(null)
        private set

    var panic by mutableStateOf<PanicStatus>(PanicStatus.Idle)
        private set

    init {
        dataClient.addListener(this, PhoneLink.stateFilterUri, DataClient.FILTER_LITERAL)
        capabilityClient.addListener(this, WatchLink.PHONE_CAPABILITY)
        viewModelScope.launch {
            val stored = PhoneLink.readState(app)
            // A state the listener delivered meanwhile is newer than this read.
            if (state == null) update(stored)
            loaded = true
        }
        viewModelScope.launch { setPhone(PhoneLink.reachablePhone(app)) }
    }

    override fun onDataChanged(events: DataEventBuffer) {
        PhoneLink.stateFrom(events)?.let(::update)
    }

    override fun onCapabilityChanged(info: CapabilityInfo) {
        setPhone(PhoneLink.pickPhone(info.nodes))
    }

    private fun setPhone(node: String?) {
        phoneNode = node
        phoneReachable = node != null
    }

    fun requestWipe() {
        if (panic != PanicStatus.Idle) return
        val node = phoneNode
        if (node == null) {
            panic = PanicStatus.Finished(PanicResult.PHONE_AWAY)
            return
        }
        val id = UUID.randomUUID().toString()
        request = id
        panic = PanicStatus.Sending
        viewModelScope.launch {
            panic =
                try {
                    if (
                        withTimeout(SEND_TIMEOUT_MS) {
                            PhoneLink.sendPanic(getApplication(), node, id)
                        }
                    ) {
                        PanicStatus.Waiting(id)
                    } else {
                        PanicStatus.Finished(PanicResult.OPEN_PHONE)
                    }
                } catch (e: ApiException) {
                    // Any other failure may follow a request the phone acted on.
                    PanicStatus.Finished(
                        if (e.statusCode == WearableStatusCodes.TARGET_NODE_NOT_CONNECTED)
                            PanicResult.PHONE_AWAY
                        else PanicResult.UNCONFIRMED
                    )
                } catch (e: TimeoutCancellationException) {
                    PanicStatus.Finished(PanicResult.UNCONFIRMED)
                }
            // The answer may have landed before the acknowledgment did, or
            // before the send gave up.
            update(null)
            if (panic != PanicStatus.Waiting(id)) return@launch
            answerTimeout = launch {
                delay(ANSWER_TIMEOUT_MS)
                if (panic == PanicStatus.Waiting(id)) {
                    panic = PanicStatus.Finished(PanicResult.UNCONFIRMED)
                }
            }
        }
    }

    fun dismissResult() {
        if (panic is PanicStatus.Finished) panic = PanicStatus.Idle
    }

    // Null keeps the state and only re-checks a waiting request against it.
    private fun update(next: WatchState?) {
        if (next != null) state = next
        val status = panic.after(state, request)
        if (status is PanicStatus.Finished && panic is PanicStatus.Waiting) answerTimeout?.cancel()
        panic = status
    }

    override fun onCleared() {
        dataClient.removeListener(this)
        capabilityClient.removeListener(this, WatchLink.PHONE_CAPABILITY)
    }
}
