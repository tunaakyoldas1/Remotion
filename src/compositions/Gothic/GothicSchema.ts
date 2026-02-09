import { z } from "zod";

export const GothicDialogueSchema = z.object({
    // Left Portrait
    leftPortraitVisible: z.boolean().describe("Show LEFT Portrait"),
    leftPortraitActive: z.boolean().describe("Highlight LEFT Portrait"),
    leftPortraitX: z.number().step(0.001).describe("Left Portrait X (%)"),
    leftPortraitY: z.number().step(0.001).describe("Left Portrait Y (%)"),
    leftPortraitScale: z.number().step(0.001).describe("Left Portrait Scale"),
    leftPortraitRotation: z.number().step(0.001).describe("Left Portrait Rotation (deg)"),
    leftPortraitZIndex: z.number().int().describe("Left Portrait Layer (Z-Index)"),

    // Right Portrait
    rightPortraitVisible: z.boolean().describe("Show RIGHT Portrait"),
    rightPortraitActive: z.boolean().describe("Highlight RIGHT Portrait"),
    rightPortraitX: z.number().step(0.001).describe("Right Portrait X (%)"),
    rightPortraitY: z.number().step(0.001).describe("Right Portrait Y (%)"),
    rightPortraitScale: z.number().step(0.001).describe("Right Portrait Scale"),
    rightPortraitRotation: z.number().step(0.001).describe("Right Portrait Rotation (deg)"),
    rightPortraitZIndex: z.number().int().describe("Right Portrait Layer (Z-Index)"),

    // Dialogue Logic
    dialogueText: z.string().describe("Dialogue Text"),
    characterName: z.string().describe("Speaker Name"),
    dialogueVisible: z.boolean().describe("Show Dialogue Box"),
    typingSpeed: z.number().step(0.001).describe("Typing Speed (chars/frame)"),
    typingDelay: z.number().step(1).optional().describe("Typing Delay (frames)"),

    // Dialogue Customization
    dialogueBoxX: z.number().step(0.001).describe("Dialogue X Position (%)"),
    dialogueBoxY: z.number().step(0.001).describe("Dialogue Y Position (%)"),
    dialogueBoxScale: z.number().step(0.001).describe("Dialogue Box Scale"),
    dialogueBoxWidth: z.number().step(0.001).describe("Dialogue Box Width (%)"),
    dialogueBoxHeight: z.number().step(0.001).describe("Dialogue Box Height (%)"),

    // Layout / Grouping (Global)
    layoutX: z.number().step(0.001).describe("Global Group X (%)"),
    layoutY: z.number().step(0.001).describe("Global Group Y (%)"),
    layoutScale: z.number().step(0.001).describe("Global Group Scale"),

    // Animation & Feel
    breathingIntensity: z.number().step(0.001).describe("Breathing Intensity (0-1)"),
    entranceDelay: z.number().step(1).describe("Box Entrance Delay (frames)"),

    // Text Styling
    dialogueFontSize: z.number().step(0.001).describe("Font Size (px)"),
    dialogueFontFamily: z.string().describe("Font Family"),
    dialogueTextOffsetX: z.number().step(0.001).describe("Text Offset X (px)"),
    dialogueTextOffsetY: z.number().step(0.001).describe("Text Offset Y (px)"),
    mysticEffectIntensity: z.number().step(0.001).describe("Mystic Effect (0 = Off)"),

    // Script / Timeline
    script: z.array(z.object({
        startFrame: z.number().describe("Start Frame"),
        endFrame: z.number().optional().describe("End Frame (Optional)"),
        dialogueText: z.string().optional().describe("Dialogue Text"),
        characterName: z.string().optional().describe("Character Name"),
        leftCharacterSrc: z.string().optional().describe("Left Char Image"),
        rightCharacterSrc: z.string().optional().describe("Right Char Image"),
        leftPortraitActive: z.boolean().optional().describe("Left Active?"),
        rightPortraitActive: z.boolean().optional().describe("Right Active?"),
        mysticEffectIntensity: z.number().optional().describe("Mystic Intensity"),

        // Layout Overrides
        dialogueBoxX: z.number().optional().describe("Box X (%)"),
        dialogueBoxY: z.number().optional().describe("Box Y (%)"),
        dialogueBoxWidth: z.number().optional().describe("Box Width (%)"),
        dialogueBoxHeight: z.number().optional().describe("Box Height (%)"),
        dialogueBoxScale: z.number().optional().describe("Box Scale"),
        dialogueFontSize: z.number().optional().describe("Font Size"),
        typingSpeed: z.number().optional().describe("Typing Speed"),
        typingDelay: z.number().optional().describe("Typing Delay (Frames)"),
    })).describe("Narrative Script (Timeline Events)"),
});

export type GothicDialogueProps = z.infer<typeof GothicDialogueSchema>;
