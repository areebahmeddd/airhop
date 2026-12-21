// The app's one screen: the phone's unread count and the panic wipe, then
// where a request stands once one is sent.
import SwiftUI

struct ContentView: View {
  @Environment(WatchModel.self) private var model
  // Always On: the wrist is down, so nothing is tappable and the count is
  // redacted if the wearer hides sensitive data there.
  @Environment(\.isLuminanceReduced) private var dimmed
  @State private var confirming = false

  var body: some View {
    NavigationStack {
      Group {
        switch model.panic {
        case .idle: home
        case .sending, .waiting: wiping
        case .finished(let result): finished(result)
        }
      }
      // A proper noun, never translated.
      .navigationTitle(Text(verbatim: "Airhop"))
    }
    // A second, explicit tap on the destructive button, with Cancel beside it.
    .alert(Text("watch_confirm_title"), isPresented: $confirming) {
      Button(role: .destructive) {
        model.requestWipe()
      } label: {
        Text("watch_wipe_now")
      }
      Button(role: .cancel) {
      } label: {
        Text("watch_cancel")
      }
    } message: {
      Text("watch_confirm_body")
    }
    .sensoryFeedback(trigger: model.panic) { _, status in
      guard case .finished(let result) = status else { return nil }
      return result == .erased ? .success : .error
    }
  }

  @ViewBuilder
  private var home: some View {
    if let state = model.state {
      ScrollView {
        VStack(spacing: 4) {
          VStack(spacing: 4) {
            // Latin digits in every language, as the phone app writes them.
            Text(verbatim: String(state.unread))
              .font(.system(.largeTitle, weight: .bold))
              .monospacedDigit()
              .privacySensitive()
            Text("watch_unread")
              .foregroundStyle(.secondary)
          }
          .accessibilityElement(children: .combine)
          if !dimmed {
            panicButton(state)
          }
        }
        .frame(maxWidth: .infinity)
      }
    } else {
      message("watch_open_phone")
    }
  }

  @ViewBuilder
  private func panicButton(_ state: WatchState) -> some View {
    // Red only while it would act; disabled, the system dims it and the line
    // below says why.
    Button(role: .destructive) {
      confirming = true
    } label: {
      Text("watch_panic")
        .frame(maxWidth: .infinity)
    }
    .buttonStyle(.borderedProminent)
    .tint(Palette.dangerFill)
    .disabled(!(state.panicAllowed && model.reachable == true))
    .padding(.top, 8)
    if model.reachable == false {
      hint("watch_phone_away")
    } else if !state.panicAllowed {
      hint("watch_panic_off")
    }
  }

  private var wiping: some View {
    VStack(spacing: 8) {
      ProgressView()
      Text("watch_wiping")
    }
  }

  private func finished(_ result: PanicResult) -> some View {
    ScrollView {
      VStack(spacing: 12) {
        Text("watch_panic")
          .font(.headline)
          .accessibilityAddTraits(.isHeader)
        Text(resultText(result))
          .multilineTextAlignment(.center)
        Button {
          model.dismissResult()
        } label: {
          Text("watch_done")
            .frame(maxWidth: .infinity)
        }
      }
    }
  }

  private func resultText(_ result: PanicResult) -> LocalizedStringKey {
    switch result {
    case .erased: return "watch_wiped"
    case .keysKept: return "watch_keys_kept"
    case .refused: return "watch_panic_off"
    case .unconfirmed: return "watch_unconfirmed"
    case .phoneAway: return "watch_phone_away"
    }
  }

  private func message(_ key: LocalizedStringKey) -> some View {
    ScrollView {
      Text(key)
        .multilineTextAlignment(.center)
        .frame(maxWidth: .infinity)
    }
  }

  private func hint(_ key: LocalizedStringKey) -> some View {
    Text(key)
      .font(.footnote)
      .foregroundStyle(.secondary)
      .multilineTextAlignment(.center)
  }
}

// `dangerFill` from src/ui/theme.ts, the one color on screen, since the panic
// wipe is the one destructive action. The rest is the system's white on black.
private enum Palette {
  static let dangerFill = Color(red: 220 / 255.0, green: 38 / 255.0, blue: 38 / 255.0)
}
