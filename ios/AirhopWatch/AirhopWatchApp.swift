// Airhop on Apple Watch: a remote for the phone, never a mesh node. It holds no
// keys and no history, only the last state the phone sent.
import SwiftUI

@main
struct AirhopWatchApp: App {
  @State private var model = WatchModel()

  var body: some Scene {
    WindowGroup {
      ContentView()
        .environment(model)
    }
    // Keeps the complication on the phone's count with the app closed.
    .backgroundTask(.watchConnectivity) {
      await model.waitForDelivery()
    }
  }
}
