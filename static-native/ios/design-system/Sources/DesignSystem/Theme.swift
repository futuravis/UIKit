import Foundation

/// Mirrors the `Theme` object returned by `GET /api/themes/:name` (see packages/api-contract).
public struct Theme: Codable, Equatable, Sendable {
    public struct Tokens: Codable, Equatable, Sendable {
        public var color: [String: String]
        public var spacing: [String: Double]
        public var radius: [String: Double]
        public var fontSize: [String: Double]

        public init(color: [String: String], spacing: [String: Double], radius: [String: Double], fontSize: [String: Double]) {
            self.color = color
            self.spacing = spacing
            self.radius = radius
            self.fontSize = fontSize
        }
    }

    public var name: String
    public var isDefault: Bool
    public var tokens: Tokens

    public init(name: String, isDefault: Bool, tokens: Tokens) {
        self.name = name
        self.isDefault = isDefault
        self.tokens = tokens
    }

    /// Looked-up values fall back to these when a token is missing, so a partial theme never crashes the UI.
    public func hex(_ name: String) -> String { tokens.color[name] ?? Theme.light.tokens.color[name] ?? "#FF00FF" }
    public func spacing(_ name: String) -> Double { tokens.spacing[name] ?? Theme.light.tokens.spacing[name] ?? 0 }
    public func radius(_ name: String) -> Double { tokens.radius[name] ?? Theme.light.tokens.radius[name] ?? 0 }
    public func fontSize(_ name: String) -> Double { tokens.fontSize[name] ?? Theme.light.tokens.fontSize[name] ?? 17 }
}

public extension Theme {
    /// Bundled copy of the seeded `light` theme. Used before the first network load and offline.
    static let light = Theme(
        name: "light", isDefault: true,
        tokens: .init(
            color: [
                "primary": "#0A84FF", "onPrimary": "#FFFFFF", "background": "#F2F2F7", "surface": "#FFFFFF",
                "textPrimary": "#111111", "textSecondary": "#6B6B70", "border": "#D1D1D6",
                "success": "#34C759", "warning": "#FF9F0A", "danger": "#FF3B30",
            ],
            spacing: ["xs": 4, "sm": 8, "md": 16, "lg": 24, "xl": 32],
            radius: ["sm": 4, "md": 8, "lg": 16],
            fontSize: ["caption": 12, "body": 17, "title": 22, "largeTitle": 34]
        )
    )
}
