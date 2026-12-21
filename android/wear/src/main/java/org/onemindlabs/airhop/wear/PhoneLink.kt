// The watch's side of the Data Layer: reading the phone's state, finding the
// phone, and sending it a panic request.
package org.onemindlabs.airhop.wear

import android.content.ComponentName
import android.content.Context
import android.net.Uri
import androidx.wear.tiles.TileService
import androidx.wear.watchface.complications.datasource.ComplicationDataSourceUpdateRequester
import com.google.android.gms.common.api.ApiException
import com.google.android.gms.wearable.CapabilityClient
import com.google.android.gms.wearable.DataEvent
import com.google.android.gms.wearable.DataEventBuffer
import com.google.android.gms.wearable.DataItem
import com.google.android.gms.wearable.DataMapItem
import com.google.android.gms.wearable.Node
import com.google.android.gms.wearable.PutDataRequest
import com.google.android.gms.wearable.Wearable
import kotlinx.coroutines.tasks.await

internal object PhoneLink {
    val stateUri: Uri =
        Uri.Builder().scheme(PutDataRequest.WEAR_URI_SCHEME).path(WatchLink.STATE_PATH).build()

    // The listener's filter needs a host, or it ignores the path: `*` is any
    // node, the one phone included.
    val stateFilterUri: Uri = stateUri.buildUpon().authority("*").build()

    // The newest state the Data Layer holds on this watch. It keeps the last
    // DataItem through a restart and while the phone is away, so this answers
    // without the phone in reach.
    suspend fun readState(context: Context): WatchState? =
        try {
            val items = Wearable.getDataClient(context).getDataItems(stateUri).await()
            try {
                items.firstNotNullOfOrNull(::parse)
            } finally {
                items.release()
            }
        } catch (e: ApiException) {
            null
        }

    fun stateFrom(events: DataEventBuffer): WatchState? =
        events
            .filter {
                it.type == DataEvent.TYPE_CHANGED && it.dataItem.uri.path == WatchLink.STATE_PATH
            }
            .firstNotNullOfOrNull { parse(it.dataItem) }

    private fun parse(item: DataItem): WatchState? =
        WatchState.parse(DataMapItem.fromDataItem(item).dataMap.getString(WatchLink.STATE_KEY))

    suspend fun reachablePhone(context: Context): String? =
        try {
            val info =
                Wearable.getCapabilityClient(context)
                    .getCapability(WatchLink.PHONE_CAPABILITY, CapabilityClient.FILTER_REACHABLE)
                    .await()
            pickPhone(info.nodes)
        } catch (e: ApiException) {
            null
        }

    // A phone over Bluetooth before one reachable only through Google's cloud.
    fun pickPhone(nodes: Set<Node>): String? =
        (nodes.firstOrNull { it.isNearby } ?: nodes.firstOrNull())?.id

    // True once the phone has handed the request to Airhop, false when it could
    // not start Airhop. Throws ApiException when the request never arrived.
    suspend fun sendPanic(context: Context, nodeId: String, requestId: String): Boolean {
        val ack =
            Wearable.getMessageClient(context)
                .sendRequest(nodeId, WatchLink.PANIC_PATH, requestId.toByteArray(Charsets.US_ASCII))
                .await()
        return ack.contentEquals(WatchLink.ACK_DELIVERED)
    }

    // The tile and the complication read the state when asked, so a new one
    // only has to tell them to ask again.
    fun refreshSurfaces(context: Context) {
        TileService.getUpdater(context).requestUpdate(UnreadTileService::class.java)
        ComplicationDataSourceUpdateRequester.create(
                context,
                ComponentName(context, UnreadComplicationService::class.java),
            )
            .requestUpdateAll()
    }
}
