import Foundation

/// Checks whether a video has a picture.
///
/// - [Docs](https://vumbnail.com/docs/missing-videos/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
func videoExists(_ id: String) async throws -> Bool {
    guard let url = URL(string: "https://vumbnail.com/\(id).jpg") else { return false }
    let (_, response) = try await URLSession.shared.data(from: url)
    guard let reply = response as? HTTPURLResponse, reply.statusCode == 200 else { return false }
    let name = reply.value(forHTTPHeaderField: "Content-Disposition") ?? ""
    return !name.contains("error.jpg") && !name.contains("locked.jpg")
}
