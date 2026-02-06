import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const BrandSchema = z.object({
    // Branding
    logoVisible: z.boolean().describe("Show Logo"),
    brandColor: zColor().describe("Primary Brand Color"),
    watermarkText: z.string().describe("Watermark Text (Draft/Confidential)"),
});

export type BrandProps = z.infer<typeof BrandSchema>;
