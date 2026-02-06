import { z } from "zod";
import { zColor } from "@remotion/zod-types";
import { DebugSchema } from "../../types/schemas/DebugSchema";
import { CinematicSchema } from "../../types/schemas/CinematicSchema";
import { AudioSchema } from "../../types/schemas/AudioSchema";
import { BrandSchema } from "../../types/schemas/BrandSchema";

import { MotionSchema } from "../../types/schemas/MotionSchema";
import { TypographySchema } from "../../types/schemas/TypographySchema";

import { LayerSchema } from "../../types/schemas/LayerSchema";
import { AssetBankSchema } from "../../types/schemas/AssetBankSchema";

// Specific controls for this scene
const HologramSpecifics = z.object({
    // Content
    titleText: z.string().describe("Main Content"),

    // Appearance
    themePreset: z.enum(["Cyber Cyan", "Warning Red", "Matrix Green", "Custom"]).describe("Color Theme"),
    customColor: zColor().describe("Custom Color (only if 'Custom' is selected)"),

    // Layout
    fontSize: z.number().min(20).max(100).step(5).describe("Font Size (px)"),
    textAlignment: z.enum(["left", "center", "right"]).describe("Text Alignment"),

    // Effects
    typingSpeed: z.number().min(0.5).max(5).step(0.1).describe("Typing Speed"),
    glitchIntensity: z.number().min(0).max(1).step(0.1).describe("Glitch Intensity"),

    // Advanced Effects
    cameraShakeIntensity: z.number().min(0).max(10).step(1).describe("Camera Shake"),
    glitchMode: z.enum(["Standard", "VHS", "Weak Signal", "Heavy"]).describe("Glitch Style"),

    // Local Toggles
    showGrid: z.boolean().describe("Background Grid (Scene)"),
    showRings: z.boolean().describe("Decor Rings"),
});

// Composed Schema: The "LEGO" approach with Folders (Nesting)
// Composed Schema: The "LEGO" approach with Folders (Nesting)
export const HologramSchema = z.object({
    content: HologramSpecifics, // Main content moved to folder
    assets: AssetBankSchema,    // Asset Bank Overrides
    debug: DebugSchema,
    visual: CinematicSchema,  // Renamed "Cinematic" -> "Visual" for shorter UI
    audio: AudioSchema,
    brand: BrandSchema,
    motion: MotionSchema,
    typography: TypographySchema,
    layers: LayerSchema
});

export type HologramProps = z.infer<typeof HologramSchema>;
