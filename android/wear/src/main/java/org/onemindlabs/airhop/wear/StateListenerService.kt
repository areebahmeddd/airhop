// Keeps the tile and the complication on the phone's count with the app closed.
package org.onemindlabs.airhop.wear

import com.google.android.gms.wearable.DataEventBuffer
import com.google.android.gms.wearable.WearableListenerService

class StateListenerService : WearableListenerService() {

    override fun onDataChanged(events: DataEventBuffer) {
        PhoneLink.refreshSurfaces(this)
    }
}
