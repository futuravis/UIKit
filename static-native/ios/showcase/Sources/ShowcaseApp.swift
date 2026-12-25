import DesignSystem
import SwiftUI

@main
struct ShowcaseApp: App {
    @StateObject private var store = ThemeStore(
        client: ThemeClient(baseURL: URL(string: ProcessInfo.processInfo.environment["API_URL"] ?? "http://localhost:3000")!)
    )
    @State private var themeName = "light"

    var body: some Scene {
        WindowGroup {
            VStack(spacing: 0) {
                Picker("Theme", selection: $themeName) {
                    Text("Light").tag("light")
                    Text("Dark").tag("dark")
                }
                .pickerStyle(.segmented)
                .padding()
                DesignSystemGallery()
            }
            .environmentObject(store)
            .task(id: themeName) { await store.load(named: themeName) }
        }
    }
}
