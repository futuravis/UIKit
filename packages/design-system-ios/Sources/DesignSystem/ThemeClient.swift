import Foundation

public enum ThemeClientError: Error, Equatable {
    case badStatus(Int)
}

/// Fetches themes from the API in apps/api.
public struct ThemeClient: Sendable {
    public var baseURL: URL
    private let session: URLSession

    public init(baseURL: URL, session: URLSession = .shared) {
        self.baseURL = baseURL
        self.session = session
    }

    public func fetchTheme(named name: String) async throws -> Theme {
        let url = baseURL.appendingPathComponent("api/themes/\(name)")
        let (data, response) = try await session.data(from: url)
        if let http = response as? HTTPURLResponse, !(200..<300).contains(http.statusCode) {
            throw ThemeClientError.badStatus(http.statusCode)
        }
        return try JSONDecoder().decode(Theme.self, from: data)
    }
}
