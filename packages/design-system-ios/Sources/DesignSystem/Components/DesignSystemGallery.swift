import SwiftUI

/// One screen that shows every component. Drop it into any app to preview the active theme.
public struct DesignSystemGallery: View {
    @EnvironmentObject private var store: ThemeStore

    public init() {}

    public var body: some View {
        let theme = store.theme
        ScrollView {
            VStack(alignment: .leading, spacing: theme.spacing("lg")) {
                Text("Design System · \(theme.name)")
                    .font(.system(size: theme.fontSize("largeTitle"), weight: .bold))
                    .foregroundColor(Color(hex: theme.hex("textPrimary")))
                if let error = store.loadError {
                    DSBadge("Offline: \(error)", kind: .warning)
                }
                DSCard {
                    VStack(alignment: .leading, spacing: theme.spacing("sm")) {
                        Text("Card title")
                            .font(.system(size: theme.fontSize("title")))
                            .foregroundColor(Color(hex: theme.hex("textPrimary")))
                        Text("Secondary text on a surface.")
                            .font(.system(size: theme.fontSize("body")))
                            .foregroundColor(Color(hex: theme.hex("textSecondary")))
                        HStack(spacing: theme.spacing("sm")) {
                            DSButton("Primary") {}
                            DSButton("Secondary", style: .secondary) {}
                        }
                    }
                }
                HStack(spacing: theme.spacing("sm")) {
                    DSBadge("success", kind: .success)
                    DSBadge("warning", kind: .warning)
                    DSBadge("danger", kind: .danger)
                }
            }
            .padding(theme.spacing("lg"))
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(Color(hex: theme.hex("background")).ignoresSafeArea())
        .dsTheme(theme)
    }
}
