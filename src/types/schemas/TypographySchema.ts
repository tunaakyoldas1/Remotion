import { z } from "zod";

export const TypographySchema = z.object({
    // Fonts
    primaryFont: z.enum(["Orbitron", "Inter", "Roboto Mono", "Arial"]).describe("Title Font"),
    secondaryFont: z.enum(["Orbitron", "Inter", "Roboto Mono", "Arial"]).describe("Body Font"),

    // Hierarchy
    textHierarchyScale: z.number().min(1).max(2).step(0.1).describe("Title/Body Scale Ratio"),
});

export type TypographyProps = z.infer<typeof TypographySchema>;
