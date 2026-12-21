// The watch's complication: the phone's unread count on the watch face and in
// the Smart Stack, opening the app on a tap.
//
// It reads nothing from the phone itself. The watch app writes each state it
// receives into the App Group and asks WidgetKit to reload, so this and the
// app cannot disagree.
import SwiftUI
import WidgetKit

@main
struct UnreadWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: WatchStore.kind, provider: UnreadTimeline()) { entry in
      UnreadView(entry: entry)
    }
    .configurationDisplayName(Text(verbatim: "Airhop"))
    .description("watch_widget_description")
    // Rectangular is the one family the Smart Stack shows.
    .supportedFamilies([
      .accessoryCircular, .accessoryCorner, .accessoryInline, .accessoryRectangular,
    ])
  }
}

struct UnreadEntry: TimelineEntry {
  let date: Date
  let unread: Int?
}

struct UnreadTimeline: TimelineProvider {
  // The gallery shows a sample count, so the face can be laid out around one.
  func placeholder(in context: Context) -> UnreadEntry {
    UnreadEntry(date: Date(), unread: 3)
  }

  func getSnapshot(in context: Context, completion: @escaping (UnreadEntry) -> Void) {
    completion(context.isPreview ? placeholder(in: context) : current())
  }

  // `.never`: the app reloads on every state it receives, and nothing changes
  // without one.
  func getTimeline(in context: Context, completion: @escaping (Timeline<UnreadEntry>) -> Void) {
    completion(Timeline(entries: [current()], policy: .never))
  }

  private func current() -> UnreadEntry {
    let state = UserDefaults(suiteName: WatchStore.suiteName).flatMap(WatchStore.read(from:))
    return UnreadEntry(date: Date(), unread: state?.unread)
  }
}

struct UnreadView: View {
  @Environment(\.widgetFamily) private var family
  let entry: UnreadEntry

  var body: some View {
    content
      .privacySensitive()
      .containerBackground(.clear, for: .widget)
  }

  @ViewBuilder
  private var content: some View {
    // Latin digits in every language, as the phone app writes them. Before the
    // phone has sent anything there is no count, rather than a zero that would
    // read as none unread.
    let count = entry.unread.map { String($0) }
    switch family {
    case .accessoryInline:
      if let count {
        Text(verbatim: unreadLabel(count))
      } else {
        Text(verbatim: "Airhop")
      }
    case .accessoryCorner:
      PixelMark()
        .fill(.primary)
        .frame(width: 22, height: 12)
        .widgetLabel {
          if let count { Text(verbatim: count) }
        }
        .accessibilityLabel(Text(verbatim: count.map(unreadLabel) ?? "Airhop"))
    case .accessoryRectangular:
      HStack(spacing: 8) {
        PixelMark()
          .fill(.primary)
          .frame(width: 22, height: 12)
          .accessibilityHidden(true)
        VStack(alignment: .leading, spacing: 0) {
          Text(verbatim: "Airhop")
            .font(.headline)
            .widgetAccentable()
          if let count {
            Text(verbatim: unreadLabel(count))
          } else {
            Text("watch_open_phone")
              .foregroundStyle(.secondary)
              .lineLimit(2)
          }
        }
      }
      .frame(maxWidth: .infinity, alignment: .leading)
      .accessibilityElement(children: .combine)
    default:
      ZStack {
        AccessoryWidgetBackground()
        VStack(spacing: 2) {
          PixelMark()
            .fill(.primary)
            .frame(width: 16, height: 9)
            .accessibilityHidden(true)
          if let count {
            Text(verbatim: count)
              .font(.system(.title3, weight: .bold))
              .monospacedDigit()
              .minimumScaleFactor(0.5)
              .lineLimit(1)
              .widgetAccentable()
          }
        }
        .padding(4)
      }
      .accessibilityElement(children: .ignore)
      .accessibilityLabel(Text(verbatim: count.map(unreadLabel) ?? "Airhop"))
    }
  }
}

// "Unread: 3", from the extension's own Localizable tables. A label and a
// value, which needs no plural forms in any language.
private func unreadLabel(_ count: String) -> String {
  String.localizedStringWithFormat(NSLocalizedString("watch_unread_count", comment: ""), count)
}

// The Airhop mark, as AirhopWidget.swift draws it on the phone: one rectangle
// per cell of its 11 by 6 grid. Mirror-symmetric, so right-to-left needs no
// flipped copy.
private struct PixelMark: Shape {
  private static let rows = [
    "##.......##",
    ".##.....##.",
    "..##.#.##..",
    "...#####...",
    "....###....",
    ".....#.....",
  ]

  func path(in rect: CGRect) -> Path {
    let cellWidth = rect.width / 11
    let cellHeight = rect.height / 6
    var path = Path()
    for (y, row) in Self.rows.enumerated() {
      for (x, cell) in row.enumerated() where cell == "#" {
        path.addRect(
          CGRect(
            x: rect.minX + CGFloat(x) * cellWidth,
            y: rect.minY + CGFloat(y) * cellHeight,
            width: cellWidth,
            height: cellHeight
          )
        )
      }
    }
    return path
  }
}
