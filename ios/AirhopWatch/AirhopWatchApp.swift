// Airhop on Apple Watch: a remote for the phone, never a mesh node. It holds no
// keys and no history, only the last state the phone sent over
// WatchConnectivity, which the complication also reads.
import SwiftUI

@main
struct AirhopWatchApp: App {
  @State private var model = WatchModel()

  var body: some Scene {
    WindowGroup {
      ContentView()
        .environment(model)
    }
    // A new state from the phone while the app is not on screen. Handled, so
    // the complication follows the phone's count without the app being opened.
    .backgroundTask(.watchConnectivity) {
      await model.waitForDelivery()
    }
  }
}
