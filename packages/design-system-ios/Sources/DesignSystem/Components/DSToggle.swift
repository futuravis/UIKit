import SwiftUI

public struct DSToggle: View {
    @Environment(\.dsTheme) private var theme
    private let title: String
    @Binding private var isOn: Bool

    public init(_ title: String, isOn: Binding<Bool>) {
        self.title = title
        self._isOn = isOn
    }

    public var body: some View {
        Toggle(isOn: $isOn) {
            Text(title)
                .font(.system(size: theme.fontSize("body")))
                .foregroundColor(Color(hex: theme.hex("textPrimary")))
        }
        .tint(Color(hex: theme.hex("primary")))
    }
}
