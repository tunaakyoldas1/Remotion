import { z } from "zod";

export const MotionSchema = z.object({
    // Timing
    globalAnimationSpeed: z.number().min(0.1).max(2).step(0.1).describe("Global Speed (1x)"),

    // Entrance Animation
    entranceType: z.enum(["None", "Fade", "Zoom In", "Slide Up", "Hard Cut"]).describe("Entrance Style"),

    // Character
    easingPreset: z.enum(["Linear", "Soft", "Bouncy", "Elastic"]).describe("Easing Type"),
});

export type MotionProps = z.infer<typeof MotionSchema>;
