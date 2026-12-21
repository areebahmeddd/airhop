// The tile: the phone's unread count, opening the app on a tap. No panic
// button here, so a wipe always goes through the app's confirmation.
package org.onemindlabs.airhop.wear

import androidx.wear.protolayout.ActionBuilders
import androidx.wear.protolayout.LayoutElementBuilders
import androidx.wear.protolayout.ModifiersBuilders
import androidx.wear.protolayout.TimelineBuilders
import androidx.wear.protolayout.material3.MaterialScope
import androidx.wear.protolayout.material3.Typography
import androidx.wear.protolayout.material3.primaryLayout
import androidx.wear.protolayout.material3.text
import androidx.wear.protolayout.types.layoutString
import androidx.wear.tiles.Material3TileService
import androidx.wear.tiles.RequestBuilders
import androidx.wear.tiles.TileBuilders

class UnreadTileService : Material3TileService() {

    override suspend fun MaterialScope.tileResponse(
        requestParams: RequestBuilders.TileRequest
    ): TileBuilders.Tile {
        val state = PhoneLink.readState(this@UnreadTileService)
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
            primaryLayout(
                titleSlot = { text(getString(R.string.app_name).layoutString) },
                mainSlot = {
                    if (state == null) {
                        text(getString(R.string.watch_open_phone).layoutString, maxLines = 3)
                    } else {
                        // In the main slot: the layout drops a bottom label
                        // with no bottom slot under it.
                        LayoutElementBuilders.Column.Builder()
                            .addContent(
                                text(
                                    state.unread.toString().layoutString,
                                    typography = Typography.DISPLAY_LARGE,
                                )
                            )
                            .addContent(
                                text(
                                    getString(R.string.watch_unread).layoutString,
                                    typography = Typography.LABEL_MEDIUM,
                                )
                            )
                            .build()
                    }
                },
                onClick = openApp,
            )
        return TileBuilders.Tile.Builder()
            .setTileTimeline(TimelineBuilders.Timeline.fromLayoutElement(layout))
            .build()
    }
}
