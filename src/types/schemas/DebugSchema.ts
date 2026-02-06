import { z } from "zod";

export const DebugSchema = z.object({
    // Global Debug Controls
    showDebugPanel: z.boolean().describe("Toggle Admin Dashboard"),

    // Visual Guides
    showSafeZones: z.boolean().describe("Show TV Safe Areas (Title/Action)"),
    showGrid: z.boolean().describe("Show Layout Grid (Rule of Thirds)"),
    showMobileGuides: z.boolean().describe("Show 9:16 Mobile Guide"),
    showCrosshair: z.boolean().describe("Show Center Crosshair"),

    // Performance / Info
    showPerfStats: z.boolean().describe("Show Frame/FPS Info"),

    // Global modifiers
    globalScale: z.number().min(0.5).max(2).step(0.1).describe("Global Scene Scale (Debug)"),
    globalColorGrade: z.enum(["None", "Warm", "Cool", "B&W"]).describe("Global Filter"),
});

export type DebugProps = z.infer<typeof DebugSchema>;
