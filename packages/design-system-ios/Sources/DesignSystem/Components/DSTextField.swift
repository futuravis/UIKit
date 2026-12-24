import SwiftUI

public struct DSTextField: View {
    @Environment(\.dsTheme) private var theme
    private let label: String
    private let placeholder: String
    private let error: String?
    @Binding private var text: String

    public init(_ label: String, text: Binding<String>, placeholder: String = "", error: String? = nil) {
        self.label = label
        self._text = text
        self.placeholder = placeholder
        self.error = error
    }

    public var body: some View {
        let borderColor = Color(hex: theme.hex(error == nil ? "border" : "danger"))
        VStack(alignment: .leading, spacing: theme.spacing("xs")) {
            Text(label)
                .font(.system(size: theme.fontSize("caption"), weight: .medium))
                .foregroundColor(Color(hex: theme.hex("textSecondary")))
            TextField(placeholder, text: $text)
                .font(.system(size: theme.fontSize("body")))
                .foregroundColor(Color(hex: theme.hex("textPrimary")))
                .padding(theme.spacing("sm"))
                .background(Color(hex: theme.hex("surface")))
                .overlay(RoundedRectangle(cornerRadius: theme.radius("md")).stroke(borderColor, lineWidth: 1))
                .clipShape(RoundedRectangle(cornerRadius: theme.radius("md")))
            if let error {
                Text(error)
                    .font(.system(size: theme.fontSize("caption")))
                    .foregroundColor(Color(hex: theme.hex("danger")))
            }
        }
    }
}
