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
const ProtocolSpecifics = z.object({
    // Content
    alertText: z.string().describe("Alert Message"),
    protocolText: z.string().describe("Protocol Message"),

    // Appearance
    alertColor: zColor().describe("Alert Color"),
    protocolColor: zColor().describe("Protocol Color"),

    // Effects
    flashSpeed: z.number().min(1).max(30).describe("Flash Speed (Frames)"),
    dataFlowSpeed: z.number().min(0.1).max(5).describe("Data Flow Speed"),

    // Hologram
    hologramSize: z.number().step(0.01).describe("Hologram Size"),
    hologramY: z.number().step(0.01).describe("Hologram Y Position"),
    hologramX: z.number().step(0.01).describe("Hologram X Position"),
    hologramRotationSpeed: z.number().step(0.001).describe("Hologram Rotation Speed"),

    // Threat UI
    threatText: z.string().describe("Threat Text"),
    crawlerText: z.string().describe("Crawler Text"),
    crawlerSubText: z.string().describe("Crawler Subtext"),
    popupX: z.number().step(1).describe("Popup X %"),
    popupY: z.number().step(1).describe("Popup Y %"),
    popupScale: z.number().step(0.1).describe("Popup Scale"),
    typingDuration: z.number().step(1).describe("Typing Duration (Frames)"),

    // Visual Effects
    vignetteIntensity: z.number().min(0).max(1).step(0.05).describe("Vignette Intensity"),
    vignetteRadius: z.number().min(0).max(100).step(5).describe("Vignette Radius (%)"),
    scanlineIntensity: z.number().min(0).max(1).step(0.05).describe("Scanline Intensity"),
    noiseIntensity: z.number().min(0).max(1).step(0.05).describe("Noise Intensity"),
    chromaticAberrationIntensity: z.number().min(0).max(1).step(0.05).describe("Chromatic Aberration"),

    // Canvas Configuration
    canvasWidth: z.string().describe("Canvas Width (CSS)"),
    canvasHeight: z.string().describe("Canvas Height (CSS)"),
    cameraPositionX: z.number().step(0.1).describe("Camera X Position"),
    cameraPositionY: z.number().step(0.1).describe("Camera Y Position"),
    cameraPositionZ: z.number().step(0.1).describe("Camera Z Position (Distance)"),
    cameraFov: z.number().min(10).max(120).step(1).describe("Camera Field of View"),
});

export const ProtocolSurvivalSchema = z.object({
    content: ProtocolSpecifics,
    assets: AssetBankSchema,
    debug: DebugSchema,
    visual: CinematicSchema,
    audio: AudioSchema,
    brand: BrandSchema,
    motion: MotionSchema,
    typography: TypographySchema,
    layers: LayerSchema
});

export type ProtocolSurvivalProps = z.infer<typeof ProtocolSurvivalSchema>;
