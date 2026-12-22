// Airhop's dark palette from src/ui/theme.ts, on the black Wear OS requires.
// Monochrome like the phone app: the one color is the panic wipe's red, since
// it is the one destructive action.
package org.onemindlabs.airhop.wear

import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.wear.compose.material3.ColorScheme
import androidx.wear.compose.material3.MaterialTheme

internal object AirhopColors {
    val bg = Color(0xFF0B0B0B)
    val surfaceRaised = Color(0xFF1F1F1F)
    val textPrimary = Color(0xFFF5F5F5)
    val textSecondary = Color(0xFFA6A6A6)
    // Dark `danger`, lifted to read as ink on near-black.
    val danger = Color(0xFFEF4444)
    // `dangerFill` with `onStatus` on it, for the panic button.
    val dangerFill = Color(0xFFDC2626)
    val onStatus = Color(0xFFFFFFFF)
}

// Every role set, so no Material default hue reaches a component.
private val scheme =
    ColorScheme(
        primary = AirhopColors.textPrimary,
        primaryDim = AirhopColors.textSecondary,
        onPrimary = AirhopColors.bg,
        primaryContainer = AirhopColors.surfaceRaised,
        onPrimaryContainer = AirhopColors.textPrimary,
        secondary = AirhopColors.textPrimary,
        secondaryDim = AirhopColors.textSecondary,
        onSecondary = AirhopColors.bg,
        secondaryContainer = AirhopColors.surfaceRaised,
        onSecondaryContainer = AirhopColors.textPrimary,
        tertiary = AirhopColors.textPrimary,
        tertiaryDim = AirhopColors.textSecondary,
        onTertiary = AirhopColors.bg,
        tertiaryContainer = AirhopColors.surfaceRaised,
        onTertiaryContainer = AirhopColors.textPrimary,
        surfaceContainerLow = AirhopColors.bg,
        surfaceContainer = AirhopColors.surfaceRaised,
        surfaceContainerHigh = AirhopColors.surfaceRaised,
        outline = AirhopColors.textSecondary,
        outlineVariant = AirhopColors.surfaceRaised,
        onSurface = AirhopColors.textPrimary,
        onSurfaceVariant = AirhopColors.textSecondary,
        background = Color.Black,
        onBackground = AirhopColors.textPrimary,
        error = AirhopColors.danger,
        errorDim = AirhopColors.danger,
        onError = AirhopColors.bg,
        errorContainer = AirhopColors.dangerFill,
        onErrorContainer = AirhopColors.onStatus,
    )

@Composable
fun AirhopWatchTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = scheme, content = content)
}
