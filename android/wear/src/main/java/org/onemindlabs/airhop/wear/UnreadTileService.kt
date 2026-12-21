// The tile: the phone's unread count, opening the app on a tap. No panic
// button here, so a wipe always goes through the app's confirmation.
package org.onemindlabs.airhop.wear

import androidx.concurrent.futures.CallbackToFutureAdapter
import androidx.wear.protolayout.ActionBuilders
import androidx.wear.protolayout.ModifiersBuilders
import androidx.wear.protolayout.ResourceBuilders
import androidx.wear.protolayout.TimelineBuilders
import androidx.wear.protolayout.material3.Typography
import androidx.wear.protolayout.material3.materialScope
import androidx.wear.protolayout.material3.primaryLayout
import androidx.wear.protolayout.material3.text
import androidx.wear.protolayout.types.layoutString
import androidx.wear.tiles.RequestBuilders
import androidx.wear.tiles.TileBuilders
import androidx.wear.tiles.TileService
import com.google.common.util.concurrent.ListenableFuture
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

// The tile draws no images, so its resources never change.
private const val RESOURCES_VERSION = "1"

class UnreadTileService : TileService() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)

    override fun onTileRequest(
        requestParams: RequestBuilders.TileRequest
    ): ListenableFuture<TileBuilders.Tile> = CallbackToFutureAdapter.getFuture { completer ->
        val job = scope.launch {
            completer.set(tile(requestParams, PhoneLink.readState(this@UnreadTileService)))
        }
        completer.addCancellationListener({ job.cancel() }, Runnable::run)
        "UnreadTile"
    }

    override fun onTileResourcesRequest(
        requestParams: RequestBuilders.ResourcesRequest
    ): ListenableFuture<ResourceBuilders.Resources> =
        CallbackToFutureAdapter.getFuture { completer ->
            completer.set(
                ResourceBuilders.Resources.Builder().setVersion(RESOURCES_VERSION).build()
            )
            "UnreadTileResources"
        }

    private fun tile(
        requestParams: RequestBuilders.TileRequest,
        state: WatchState?,
    ): TileBuilders.Tile {
        val openApp =
            ModifiersBuilders.Clickable.Builder()
                .setOnClick(
                    ActionBuilders.LaunchAction.Builder()
                        .setAndroidActivity(
                            ActionBuilders.AndroidActivity.Builder()
                                .setPackageName(packageName)
                                .setClassName(MainActivity::class.java.name)
                                .build()
                        )
                        .build()
                )
                .build()
        val layout =
            materialScope(this, requestParams.deviceConfiguration) {
                primaryLayout(
                    titleSlot = { text(getString(R.string.app_name).layoutString) },
                    mainSlot = {
                        if (state == null) {
                            text(getString(R.string.watch_open_phone).layoutString, maxLines = 3)
                        } else {
                            text(
                                formatCount(state.unread).layoutString,
                                typography = Typography.DISPLAY_LARGE,
                            )
                        }
                    },
                    labelForBottomSlot =
                        if (state == null) null
                        else ({ text(getString(R.string.watch_unread).layoutString) }),
                    onClick = openApp,
                )
            }
        return TileBuilders.Tile.Builder()
            .setResourcesVersion(RESOURCES_VERSION)
            .setTileTimeline(TimelineBuilders.Timeline.fromLayoutElement(layout))
            .build()
    }

    override fun onDestroy() {
        super.onDestroy()
        scope.cancel()
    }
}
