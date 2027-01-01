// The tile: the phone's unread count, opening the app on a tap. No panic
// button here, so a wipe always goes through the app's confirmation.
package org.onemindlabs.airhop.wear

import androidx.compose.ui.graphics.toArgb
import androidx.wear.protolayout.ActionBuilders
import androidx.wear.protolayout.LayoutElementBuilders
import androidx.wear.protolayout.ModifiersBuilders
import androidx.wear.protolayout.TimelineBuilders
import androidx.wear.protolayout.material3.ColorScheme
import androidx.wear.protolayout.material3.MaterialScope
import androidx.wear.protolayout.material3.Typography
import androidx.wear.protolayout.material3.primaryLayout
import androidx.wear.protolayout.material3.text
import androidx.wear.protolayout.types.argb
import androidx.wear.protolayout.types.layoutString
import androidx.wear.tiles.Material3TileService
import androidx.wear.tiles.RequestBuilders
import androidx.wear.tiles.TileBuilders

// The app's own grays rather than the watch face's colors.
private val tileScheme =
    ColorScheme(
        onBackground = AirhopColors.textPrimary.toArgb().argb,
        onSurface = AirhopColors.textPrimary.toArgb().argb,
        onSurfaceVariant = AirhopColors.textSecondary.toArgb().argb,
    )

class UnreadTileService :
    Material3TileService(allowDynamicTheme = false, defaultColorScheme = tileScheme) {

    override suspend fun MaterialScope.tileResponse(
        requestParams: RequestBuilders.TileRequest,
    ): TileBuilders.Tile {
        val unread = PhoneLink.readState(this@UnreadTileService)?.unread
        val name = getString(R.string.app_name).layoutString
        val openApp =
            ModifiersBuilders.Clickable.Builder()
                .setOnClick(
                    ActionBuilders.LaunchAction.Builder()
                        .setAndroidActivity(
                            ActionBuilders.AndroidActivity.Builder()
                                .setPackageName(packageName)
                                .setClassName(MainActivity::class.java.name)
                                .build(),
                        )
                        .build(),
                )
                .build()
        val layout =
            primaryLayout(
                // Nothing unread leaves the name alone, in the main slot.
                titleSlot = if (unread == 0) null else ({ text(name) }),
                // Each text names its color: the slot's default role is outside
                // this scheme.
                mainSlot = {
                    if (unread == null) {
                        text(
                            getString(R.string.watch_open_phone).layoutString,
                            color = colorScheme.onSurface,
                            maxLines = 3,
                        )
                    } else if (unread == 0) {
                        text(
                            name,
                            typography = Typography.TITLE_LARGE,
                            color = colorScheme.onSurface,
                        )
                    } else {
                        LayoutElementBuilders.Column.Builder()
                            .addContent(
                                text(
                                    unread.toString().layoutString,
                                    typography = Typography.DISPLAY_LARGE,
                                    color = colorScheme.onSurface,
                                ),
                            )
                            .addContent(
                                text(
                                    getString(R.string.watch_unread).layoutString,
                                    typography = Typography.LABEL_MEDIUM,
                                    color = colorScheme.onSurfaceVariant,
                                ),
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
