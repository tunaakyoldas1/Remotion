

export const AssetBank = {
    // Brand Colors
    colors: {
        brand: {
            primary: "#00f3ff", // Cyber Cyan
            secondary: "#7000ff", // Neon Purple
            accent: "#ff003c", // Cyber Red
        },
        ui: {
            background: "#02050a", // Deep Void
            surface: "rgba(5, 10, 20, 0.85)", // Glass Panel
            border: "rgba(0, 243, 255, 0.5)", // Tech Border
            text: "#ffffff",
        },
        palettes: {
            cyberCyan: "#00f3ff",
            warningRed: "#ff2a2a",
            matrixGreen: "#2aff5d",
        }
    },

    // Typography
    fonts: {
        title: "Orbitron",
        body: "Orbitron",
        mono: "Roboto Mono",
    } as const,

    // Media (Paths relative to public/)
    media: {
        audio: {
            typing: "assets/audio/Digital Typing Sound Effect.mp4",
        },
        images: {
            // Add logos here later
        }
    },

    // Common Text
    text: {
        copyright: "© 2026 PROVIDENCE SYSTEM",
        confidential: "CONFIDENTIAL // TOP SECRET",
    }
};


