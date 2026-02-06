
import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const AssetBankSchema = z.object({
    // Brand Colors
    colors: z.object({
        brand: z.object({
            primary: zColor(),
            secondary: zColor(),
            accent: zColor(),
        }),
        ui: z.object({
            background: zColor(),
            surface: zColor(),
            border: zColor(),
            text: zColor(),
        }),
        palettes: z.object({
            cyberCyan: zColor(),
            warningRed: zColor(),
            matrixGreen: zColor(),
        })
    }),

    // Typography
    fonts: z.object({
        title: z.string(),
        body: z.string(),
        mono: z.string(),
    }),

    // Media (Paths relative to public/)
    media: z.object({
        audio: z.object({
            typing: z.string(),
        }),
        images: z.object({
            // Add logos here later if needed as z.string()
        }).optional(),
    }).optional(),

    // Common Text
    text: z.object({
        copyright: z.string(),
        confidential: z.string(),
    })
});

export type AssetBankProps = z.infer<typeof AssetBankSchema>;
