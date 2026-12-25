import SwiftUI

/// Holds the active theme and exposes it to views through the environment.
@MainActor
public final class ThemeStore: ObservableObject {
    @Published public private(set) var theme: Theme
    @Published public private(set) var loadError: String?
    private let client: ThemeClient?

    public init(theme: Theme = .light, client: ThemeClient? = nil) {
        self.theme = theme
        self.client = client
    }

    public func load(named name: String) async {
        guard let client else { return }
        do {
            theme = try await client.fetchTheme(named: name)
            loadError = nil
        } catch {
            loadError = error.localizedDescription
        }
    }
}

private struct ThemeKey: EnvironmentKey {
    static let defaultValue: Theme = .light
}

public extension EnvironmentValues {
    var dsTheme: Theme {
        get { self[ThemeKey.self] }
        set { self[ThemeKey.self] = newValue }
    }
}

public extension View {
    func dsTheme(_ theme: Theme) -> some View { environment(\.dsTheme, theme) }
}
