import SwiftUI

public struct DSButton: View {
    public enum Style { case primary, secondary }

    @Environment(\.dsTheme) private var theme
    private let title: String
    private let style: Style
    private let action: () -> Void

    public init(_ title: String, style: Style = .primary, action: @escaping () -> Void) {
        self.title = title
        self.style = style
        self.action = action
    }

    public var body: some View {
        let primary = Color(hex: theme.hex("primary"))
        Button(action: action) {
            Text(title)
                .font(.system(size: theme.fontSize("body"), weight: .semibold))
                .padding(.horizontal, theme.spacing("md"))
                .padding(.vertical, theme.spacing("sm"))
                .foregroundColor(style == .primary ? Color(hex: theme.hex("onPrimary")) : primary)
                .background(style == .primary ? primary : .clear)
                .overlay(
                    RoundedRectangle(cornerRadius: theme.radius("md"))
                        .stroke(primary, lineWidth: style == .secondary ? 1 : 0)
                )
                .clipShape(RoundedRectangle(cornerRadius: theme.radius("md")))
        }
        .buttonStyle(.plain)
    }
}
