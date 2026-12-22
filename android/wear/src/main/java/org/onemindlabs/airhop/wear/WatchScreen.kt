// The app's one screen: the phone's unread count and the panic wipe, then
// where a request stands once one is sent.
package org.onemindlabs.airhop.wear

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.wear.compose.foundation.lazy.TransformingLazyColumn
import androidx.wear.compose.foundation.lazy.rememberTransformingLazyColumnState
import androidx.wear.compose.material3.AlertDialog
import androidx.wear.compose.material3.AlertDialogDefaults
import androidx.wear.compose.material3.AppScaffold
import androidx.wear.compose.material3.ButtonDefaults
import androidx.wear.compose.material3.CircularProgressIndicator
import androidx.wear.compose.material3.EdgeButton
import androidx.wear.compose.material3.IconButtonDefaults
import androidx.wear.compose.material3.ListHeader
import androidx.wear.compose.material3.MaterialTheme
import androidx.wear.compose.material3.ScreenScaffold
import androidx.wear.compose.material3.Text

@Composable
fun WatchScreen(model: WatchModel) {
    var confirming by rememberSaveable { mutableStateOf(false) }
    val panic = model.panic
    val haptics = LocalHapticFeedback.current
    // Saved, so a recreated screen does not play a result it already played.
    var felt by rememberSaveable { mutableStateOf<PanicResult?>(null) }

    LaunchedEffect(panic) {
        val result = (panic as? PanicStatus.Finished)?.result
        if (result != null && result != felt) {
            haptics.performHapticFeedback(
                if (result == PanicResult.ERASED) HapticFeedbackType.Confirm
                else HapticFeedbackType.Reject
            )
        }
        felt = result
    }

    AppScaffold {
        when (panic) {
            PanicStatus.Idle ->
                HomeScreen(
                    state = model.state,
                    loaded = model.loaded,
                    phoneReachable = model.phoneReachable,
                    onPanic = { confirming = true },
                )
            PanicStatus.Sending,
            is PanicStatus.Waiting -> WipingScreen()
            is PanicStatus.Finished ->
                ResultScreen(
                    panic.result,
                    onDone = model::dismissResult,
                    onRetry = {
                        model.dismissResult()
                        confirming = true
                    },
                )
        }

        val wipeNow = stringResource(R.string.watch_wipe_now)
        val cancel = stringResource(R.string.watch_cancel)
        AlertDialog(
            visible = confirming,
            onDismissRequest = { confirming = false },
            title = { Text(stringResource(R.string.watch_confirm_title)) },
            text = { Text(stringResource(R.string.watch_confirm_body)) },
            confirmButton = {
                AlertDialogDefaults.ConfirmButton(
                    onClick = {
                        confirming = false
                        model.requestWipe()
                    },
                    modifier = Modifier.semantics { contentDescription = wipeNow },
                    colors =
                        IconButtonDefaults.filledIconButtonColors(
                            containerColor = AirhopColors.dangerFill,
                            contentColor = AirhopColors.onStatus,
                        ),
                )
            },
            dismissButton = {
                AlertDialogDefaults.DismissButton(
                    onClick = { confirming = false },
                    modifier = Modifier.semantics { contentDescription = cancel },
                )
            },
        )
    }
}

@Composable
private fun HomeScreen(
    state: WatchState?,
    loaded: Boolean,
    phoneReachable: Boolean?,
    onPanic: () -> Unit,
) {
    val listState = rememberTransformingLazyColumnState()
    ScreenScaffold(
        scrollState = listState,
        edgeButton = {
            // Red only while it would act; disabled, it takes the theme's
            // disabled colors and the line above says why.
            if (state != null) {
                PanicButton(onClick = onPanic, enabled = phoneReachable == true)
            }
        },
    ) { contentPadding ->
        TransformingLazyColumn(state = listState, contentPadding = contentPadding) {
            item { ListHeader { Text(stringResource(R.string.app_name)) } }
            when {
                state == null -> if (loaded) item { Message(R.string.watch_open_phone) }
                else -> {
                    // Latin digits in every language, as the phone app writes them.
                    val count = state.unread.toString()
                    item {
                        val label = stringResource(R.string.watch_unread_count, count)
                        Text(
                            count,
                            modifier =
                                Modifier.fillMaxWidth().semantics { contentDescription = label },
                            style = MaterialTheme.typography.displayLarge,
                            textAlign = TextAlign.Center,
                        )
                    }
                    item {
                        // Already spoken with the count above.
                        Message(
                            R.string.watch_unread,
                            secondary = true,
                            modifier = Modifier.clearAndSetSemantics {},
                        )
                    }
                    if (phoneReachable == false) {
                        item { Message(R.string.watch_phone_away, secondary = true) }
                    }
                }
            }
        }
    }
}

@Composable
private fun PanicButton(onClick: () -> Unit, enabled: Boolean = true) {
    EdgeButton(
        onClick = onClick,
        enabled = enabled,
        colors =
            ButtonDefaults.buttonColors(
                containerColor = AirhopColors.dangerFill,
                contentColor = AirhopColors.onStatus,
            ),
    ) {
        Text(stringResource(R.string.watch_panic))
    }
}

@Composable
private fun WipingScreen() {
    val listState = rememberTransformingLazyColumnState()
    ScreenScaffold(scrollState = listState) { contentPadding ->
        TransformingLazyColumn(state = listState, contentPadding = contentPadding) {
            item { CircularProgressIndicator() }
            item { Message(R.string.watch_wiping) }
        }
    }
}

@Composable
private fun ResultScreen(result: PanicResult, onDone: () -> Unit, onRetry: () -> Unit) {
    val listState = rememberTransformingLazyColumnState()
    ScreenScaffold(
        scrollState = listState,
        edgeButton = {
            // The phone dropped the request, so opening Airhop there wipes
            // nothing until it is sent again.
            if (result == PanicResult.OPEN_PHONE) PanicButton(onClick = onRetry)
            else EdgeButton(onClick = onDone) { Text(stringResource(R.string.watch_done)) }
        },
    ) { contentPadding ->
        TransformingLazyColumn(state = listState, contentPadding = contentPadding) {
            item { ListHeader { Text(stringResource(R.string.watch_panic)) } }
            item { Message(resultText(result)) }
        }
    }
}

@StringRes
private fun resultText(result: PanicResult): Int =
    when (result) {
        PanicResult.ERASED -> R.string.watch_wiped
        PanicResult.KEYS_KEPT -> R.string.watch_keys_kept
        PanicResult.UNCONFIRMED -> R.string.watch_unconfirmed
        PanicResult.PHONE_AWAY -> R.string.watch_phone_away
        PanicResult.OPEN_PHONE -> R.string.watch_open_phone
    }

@Composable
private fun Message(
    @StringRes text: Int,
    modifier: Modifier = Modifier,
    secondary: Boolean = false,
) {
    Text(
        stringResource(text),
        modifier = modifier.fillMaxWidth(),
        color =
            if (secondary) MaterialTheme.colorScheme.onSurfaceVariant
            else MaterialTheme.colorScheme.onSurface,
        textAlign = TextAlign.Center,
    )
}
