// The complication: the phone's unread count on the watch face, opening the
// app on a tap.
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

    override suspend fun onComplicationRequest(request: ComplicationRequest): ComplicationData? {
        if (request.complicationType != ComplicationType.SHORT_TEXT) return null
        val unread = PhoneLink.readState(this)?.unread ?: return NoDataComplicationData()
        return shortText(unread)
    }

    private fun shortText(unread: Int): ShortTextComplicationData {
        // Short text cannot be empty, so nothing unread shows the name.
        val name = getString(R.string.app_name)
        val text = if (unread > 0) unread.toString() else name
        val spoken = if (unread > 0) getString(R.string.watch_unread_count, text) else name
        val openApp =
            PendingIntent.getActivity(
                this,
                0,
                Intent(this, MainActivity::class.java),
                PendingIntent.FLAG_IMMUTABLE,
            )
        return ShortTextComplicationData.Builder(
                PlainComplicationText.Builder(text).build(),
                PlainComplicationText.Builder(spoken).build(),
            )
            .setMonochromaticImage(
                MonochromaticImage.Builder(Icon.createWithResource(this, R.drawable.ic_mark))
                    .build(),
            )
            .setTapAction(openApp)
            .build()
    }
}
