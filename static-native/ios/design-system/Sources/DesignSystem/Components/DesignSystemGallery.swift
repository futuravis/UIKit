import SwiftUI

/// One screen that shows every component. Drop it into any app to preview the active theme.
public struct DesignSystemGallery: View {
    @EnvironmentObject private var store: ThemeStore
    @State private var name = ""
    @State private var notifications = true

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
                DSCard {
                    VStack(alignment: .leading, spacing: theme.spacing("md")) {
                        DSTextField("Name", text: $name, placeholder: "Your name", error: name.count > 20 ? "Keep it under 20 characters" : nil)
                        DSToggle("Notifications", isOn: $notifications)
                        HStack(spacing: theme.spacing("sm")) {
                            DSAvatar(name: name.isEmpty ? "Siva Ram" : name)
                            DSAvatar(name: "Design System", size: 56)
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
