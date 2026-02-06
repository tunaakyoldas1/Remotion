import { z } from "zod";

export const CinematicSchema = z.object({
    // Post Processing
    globalVignette: z.boolean().describe("Vignette Effect"),
    filmGrainIntensity: z.number().min(0).max(1).step(0.1).describe("Film Grain"),
    letterbox: z.boolean().describe("Cinematic Bars (21:9)"),
});

export type CinematicProps = z.infer<typeof CinematicSchema>;
