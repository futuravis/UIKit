import XCTest
@testable import DesignSystem

final class DesignSystemTests: XCTestCase {
    func testParsesSixDigitHex() throws {
        let c = try XCTUnwrap(RGBA(hex: "#0A84FF"))
        XCTAssertEqual(c.red, 10.0 / 255, accuracy: 0.0001)
        XCTAssertEqual(c.green, 132.0 / 255, accuracy: 0.0001)
        XCTAssertEqual(c.blue, 1, accuracy: 0.0001)
        XCTAssertEqual(c.alpha, 1)
    }

    func testParsesEightDigitHexWithAlpha() throws {
        let c = try XCTUnwrap(RGBA(hex: "#00000080"))
        XCTAssertEqual(c.alpha, 128.0 / 255, accuracy: 0.0001)
    }

    func testRejectsInvalidHex() {
        XCTAssertNil(RGBA(hex: "#12345"))
        XCTAssertNil(RGBA(hex: "not-a-color"))
    }

    func testDecodesApiResponse() throws {
        let json = """
        {"name":"dark","isDefault":false,"tokens":{
          "color":{"primary":"#0A84FF"},"spacing":{"md":16},"radius":{"md":8},"fontSize":{"body":17}}}
        """
        let theme = try JSONDecoder().decode(Theme.self, from: Data(json.utf8))
        XCTAssertEqual(theme.name, "dark")
        XCTAssertEqual(theme.hex("primary"), "#0A84FF")
        XCTAssertEqual(theme.spacing("md"), 16)
    }

    func testMissingTokensFallBackToBundledLightTheme() {
        let empty = Theme(name: "x", isDefault: false, tokens: .init(color: [:], spacing: [:], radius: [:], fontSize: [:]))
        XCTAssertEqual(empty.hex("surface"), Theme.light.hex("surface"))
        XCTAssertEqual(empty.spacing("lg"), 24)
    }

    func testAvatarInitials() {
        XCTAssertEqual(DSAvatar.initials(from: "Siva Ram"), "SR")
        XCTAssertEqual(DSAvatar.initials(from: "madonna"), "M")
        XCTAssertEqual(DSAvatar.initials(from: "  ada   lovelace byron "), "AL")
        XCTAssertEqual(DSAvatar.initials(from: "   "), "?")
        XCTAssertEqual(DSAvatar.initials(from: ""), "?")
    }
}
