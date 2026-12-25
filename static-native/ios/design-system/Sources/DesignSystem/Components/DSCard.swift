import SwiftUI

public struct DSCard<Content: View>: View {
    @Environment(\.dsTheme) private var theme
    private let content: Content

    public init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }

    public var body: some View {
        content
            .padding(theme.spacing("md"))
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color(hex: theme.hex("surface")))
            .overlay(
                RoundedRectangle(cornerRadius: theme.radius("md"))
                    .stroke(Color(hex: theme.hex("border")), lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: theme.radius("md")))
    }
}
