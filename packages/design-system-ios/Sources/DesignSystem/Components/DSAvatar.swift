import SwiftUI

public struct DSAvatar: View {
    @Environment(\.dsTheme) private var theme
    private let name: String
    private let size: Double

    public init(name: String, size: Double = 40) {
        self.name = name
        self.size = size
    }

    /// Up to two uppercase initials from the first two words. "?" when the name is blank.
    public static func initials(from name: String) -> String {
        let letters = name.split(whereSeparator: { $0.isWhitespace }).prefix(2).compactMap { $0.first }
        return letters.isEmpty ? "?" : String(letters).uppercased()
    }

    public var body: some View {
        Text(DSAvatar.initials(from: name))
            .font(.system(size: size * 0.4, weight: .semibold))
            .foregroundColor(Color(hex: theme.hex("onPrimary")))
            .frame(width: size, height: size)
            .background(Color(hex: theme.hex("primary")))
            .clipShape(Circle())
            .accessibilityLabel(name)
    }
}
