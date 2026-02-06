import { z } from "zod";

export const AudioSchema = z.object({
    // Audio Mixing
    masterVolume: z.number().min(0).max(1).step(0.1).describe("Master Volume"),
    musicDucking: z.boolean().describe("Duck Music for Voice"),
});

export type AudioProps = z.infer<typeof AudioSchema>;
