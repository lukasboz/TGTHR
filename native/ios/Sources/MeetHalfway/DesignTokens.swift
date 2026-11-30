// Generated from shared/design-tokens.json.
import SwiftUI
enum MHDesign {
    static let canvas = Color(hex: 0xF9F7FF)
    static let surface = Color(hex: 0xFFFFFF)
    static let ink = Color(hex: 0x121A50)
    static let secondary = Color(hex: 0x565275)
    static let accent = Color(hex: 0x6617CB)
    static let accentSoft = Color(hex: 0xEEE6FF)
    static let border = Color(hex: 0xDED5F2)
    static let orb = Color(hex: 0xDCCAF8)
    static let muted = Color(hex: 0x655D80)
    static let surfaceTint = Color(hex: 0xF5F0FF)
    static let navy = Color(hex: 0x0C215D)
    static let pink = Color(hex: 0xCF25C9)
    static let cyan = Color(hex: 0x0DBBDD)
    static let teal = Color(hex: 0x007A89)
    static let green = Color(hex: 0x1A7E57)
    static let successSoft = Color(hex: 0xE4F8EF)
    static let magentaSoft = Color(hex: 0xFCE8FB)
    static let cyanSoft = Color(hex: 0xE5F8FC)
    static let yellow = Color(hex: 0xFFC363)
    static let magenta = Color(hex: 0xA91BBD)
    static let pageInset: CGFloat = 20
    static let cardRadius: CGFloat = 20
    static let controlRadius: CGFloat = 12
    static let tileSize: CGFloat = 52
    static let orbSize: CGFloat = 82
    static let peopleRadius: CGFloat = 75
    static let tabHeight: CGFloat = 59
    static let sidebarWidth: CGFloat = 208
    static let headingSize: CGFloat = 22
    static let bodySize: CGFloat = 14
    static let captionSize: CGFloat = 11
    static func font(_ size: CGFloat, weight: Font.Weight = .regular) -> Font {
        .custom(weight == .semibold || weight == .bold ? "Inter-SemiBold" : weight == .medium ? "Inter-Medium" : "Inter-Regular", size: size, relativeTo: .body)
    }
}
extension Color { init(hex: UInt32) { self.init(.sRGB, red: Double((hex >> 16) & 255)/255, green: Double((hex >> 8) & 255)/255, blue: Double(hex & 255)/255, opacity: 1) } }
