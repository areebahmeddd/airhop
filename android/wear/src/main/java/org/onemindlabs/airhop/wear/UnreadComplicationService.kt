// The complication: the phone's unread count on the watch face, opening the
// app on a tap. Short text only, the one type a count fills without padding.
package org.onemindlabs.airhop.wear

import android.app.PendingIntent
import android.content.Intent
import android.graphics.drawable.Icon
import androidx.wear.watchface.complications.data.ComplicationData
import androidx.wear.watchface.complications.data.ComplicationType
import androidx.wear.watchface.complications.data.MonochromaticImage
import androidx.wear.watchface.complications.data.NoDataComplicationData
import androidx.wear.watchface.complications.data.PlainComplicationText
import androidx.wear.watchface.complications.data.ShortTextComplicationData
import androidx.wear.watchface.complications.datasource.ComplicationRequest
import androidx.wear.watchface.complications.datasource.SuspendingComplicationDataSourceService

class UnreadComplicationService : SuspendingComplicationDataSourceService() {

    override fun getPreviewData(type: ComplicationType): ComplicationData? =
        if (type == ComplicationType.SHORT_TEXT) shortText(3) else null

    // Before the phone has sent anything there is no count to show, rather
    // than a zero that would read as none unread.
    override suspend fun onComplicationRequest(request: ComplicationRequest): ComplicationData? {
        if (request.complicationType != ComplicationType.SHORT_TEXT) return null
        val state = PhoneLink.readState(this) ?: return NoDataComplicationData()
        return shortText(state.unread)
    }

    private fun shortText(unread: Int): ShortTextComplicationData {
        // Latin digits in every language, as the phone app writes them.
        val count = unread.toString()
        val openApp =
            PendingIntent.getActivity(
                this,
                0,
                Intent(this, MainActivity::class.java),
                PendingIntent.FLAG_IMMUTABLE,
            )
        return ShortTextComplicationData.Builder(
                PlainComplicationText.Builder(count).build(),
                PlainComplicationText.Builder(getString(R.string.watch_unread_count, count))
                    .build(),
            )
            .setMonochromaticImage(
                MonochromaticImage.Builder(Icon.createWithResource(this, R.drawable.ic_mark))
                    .build()
            )
            .setTapAction(openApp)
            .build()
    }
}
