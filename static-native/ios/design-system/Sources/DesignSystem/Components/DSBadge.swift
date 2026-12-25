import SwiftUI

public struct DSBadge: View {
    public enum Kind: String { case success, warning, danger }

    @Environment(\.dsTheme) private var theme
    private let text: String
    private let kind: Kind

    public init(_ text: String, kind: Kind) {
        self.text = text
        self.kind = kind
    }

    public var body: some View {
        Text(text)
            .font(.system(size: theme.fontSize("caption"), weight: .medium))
            .foregroundColor(.white)
            .padding(.horizontal, theme.spacing("sm"))
            .padding(.vertical, theme.spacing("xs"))
            .background(Color(hex: theme.hex(kind.rawValue)))
            .clipShape(RoundedRectangle(cornerRadius: theme.radius("sm")))
    }
}
