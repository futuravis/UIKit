# Parity matrix: SwiftUI reference vs Ionic

Each row compares the Ionic component in `apps/ionic-showcase` with the SwiftUI component in `static-native/ios/design-system`. See the per-component loop in [plan.md](plan.md).

| Component | Ionic part | Match | Gap and workaround |
| --- | --- | --- | --- |
| Button | `IonButton` (solid, outline) | Close | None found yet |
| Card | `IonCard` + header | Close after fix | Ionic iOS mode shows the subtitle above the title. Fixed with `flex-direction: column` on the header. |
| Badge | `IonBadge` | Close | None found yet |
| TextField | `IonInput` | Partial | `fill="outline"` works only in Material mode. In iOS mode the field has an underline instead of the bordered box SwiftUI shows. Open: style the box with custom CSS, or accept. |
| Toggle | `IonToggle` | Close | None found yet |
| Avatar | `IonAvatar` with initials | Close | Same initials rule as iOS, covered by unit tests on both sides. |

Animations have not been compared yet. That is Tier 2 in the plan.

Status: SwiftUI side compiled and unit-tested in CI; it has not been rendered on a simulator yet, so visual comparison is from the Ionic side and the SwiftUI source.
