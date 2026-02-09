import { z } from "zod";
import { zColor } from "@remotion/zod-types";

const ScanLineItem = z.object({
    text: z.string(),
    font: z.enum(["Orbitron", "Roboto Mono", "Courier New"]).optional(),
    typingSpeed: z.number().step(0.01).optional(),
    color: zColor().optional(),
    size: z.number().optional()
});

export const BioScanSchema = z.object({
    scanTitle: ScanLineItem.describe("Title of the scan"),
    scanLines: z.array(ScanLineItem).describe("Lines of text content"),
    primaryColor: zColor().describe("Main text/border color"),
    alertColor: zColor().describe("Alert/Warning text color"),
    backgroundColor: zColor().describe("Background color (rgba)"),
    typingSpeed: z.number().step(0.001).describe("Global Characters per frame"),
    positionX: z.number().step(0.01).describe("Right position (%)"),
    positionY: z.number().step(0.01).describe("Top position (%)"),
    boxScale: z.number().step(0.001).describe("Overall Scale of the Box"),
    width: z.number().step(1).describe("Width in pixels"),
    fontSize: z.number().step(1).describe("Font size in pixels"),
    engagementRules: z.object({
        scanTitle: ScanLineItem.optional(),
        scanLines: z.array(ScanLineItem).optional(),
        positionX: z.number().optional(),
        positionY: z.number().optional(),
        typingSpeed: z.number().step(0.001).optional(),
        width: z.number().step(1).optional()
    }).optional()
});

export type BioScanProps = z.infer<typeof BioScanSchema>;
