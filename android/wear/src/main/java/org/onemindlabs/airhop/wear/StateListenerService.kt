// Wakes for a new state from the phone while the app is closed, so the tile
// and the complication follow the phone's count without the app open.
package org.onemindlabs.airhop.wear

import com.google.android.gms.wearable.DataEventBuffer
import com.google.android.gms.wearable.WearableListenerService

class StateListenerService : WearableListenerService() {

    override fun onDataChanged(events: DataEventBuffer) {
        PhoneLink.refreshSurfaces(this)
    }
}
