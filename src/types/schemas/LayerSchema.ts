import { z } from "zod";

export const LayerSchema = z.object({
    // Visibility Toggles
    showBackgroundLayer: z.boolean().describe("Layer: Background"),
    showMiddlegroundLayer: z.boolean().describe("Layer: Content/Character"),
    showForegroundLayer: z.boolean().describe("Layer: Effects/Particles"),
    showUILayer: z.boolean().describe("Layer: Text/HUD"),

    // Opacity Control (Fine tuning)
    backgroundOpacity: z.number().min(0).max(1).step(0.1).describe("BG Opacity"),
});

export type LayerProps = z.infer<typeof LayerSchema>;
