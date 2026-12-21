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
import java.util.UUID
import kotlinx.coroutines.Job
import kotlinx.coroutines.TimeoutCancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeout

// A request the phone has not acknowledged by now did not reach it.
private const val SEND_TIMEOUT_MS = 15_000L

// The phone's headless task gives up at 60 s, so an answer later than that is
// not coming.
private const val ANSWER_TIMEOUT_MS = 60_000L

class WatchModel(app: Application) :
    AndroidViewModel(app),
    DataClient.OnDataChangedListener,
    CapabilityClient.OnCapabilityChangedListener {

    private val dataClient = Wearable.getDataClient(app)
    private val capabilityClient = Wearable.getCapabilityClient(app)
    private var answerTimeout: Job? = null

    var state by mutableStateOf<WatchState?>(null)
        private set

    // False until the first read, so the screen does not flash "Open Airhop on
    // your phone" before the stored state arrives.
    var loaded by mutableStateOf(false)
        private set

    var phoneNode by mutableStateOf<String?>(null)
        private set

    var panic by mutableStateOf<PanicStatus>(PanicStatus.Idle)
        private set

    init {
        dataClient.addListener(this, PhoneLink.stateUri, DataClient.FILTER_LITERAL)
        capabilityClient.addListener(this, WatchLink.PHONE_CAPABILITY)
        viewModelScope.launch {
            update(PhoneLink.readState(app))
            loaded = true
        }
        viewModelScope.launch { phoneNode = PhoneLink.reachablePhone(app) }
    }

    override fun onDataChanged(events: DataEventBuffer) {
        PhoneLink.stateFrom(events)?.let(::update)
    }

    override fun onCapabilityChanged(info: CapabilityInfo) {
        phoneNode = PhoneLink.pickPhone(info.nodes)
    }

    fun requestWipe() {
        if (panic != PanicStatus.Idle) return
        val node = phoneNode
        if (node == null) {
            panic = PanicStatus.Finished(PanicResult.PHONE_AWAY)
            return
        }
        val id = UUID.randomUUID().toString()
        panic = PanicStatus.Sending
        viewModelScope.launch {
            val delivered =
                try {
                    withTimeout(SEND_TIMEOUT_MS) { PhoneLink.sendPanic(getApplication(), node, id) }
                } catch (e: ApiException) {
                    null
                } catch (e: TimeoutCancellationException) {
                    null
                }
            panic =
                when (delivered) {
                    null -> PanicStatus.Finished(PanicResult.PHONE_AWAY)
                    false -> PanicStatus.Finished(PanicResult.OPEN_PHONE)
                    true -> PanicStatus.Waiting(id)
                }
            if (delivered != true) return@launch
            // The answer may have landed before the acknowledgment did.
            update(null)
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
        val status = panic.after(state)
        if (status is PanicStatus.Finished && panic is PanicStatus.Waiting) answerTimeout?.cancel()
        panic = status
    }

    override fun onCleared() {
        dataClient.removeListener(this)
        capabilityClient.removeListener(this, WatchLink.PHONE_CAPABILITY)
    }
}
