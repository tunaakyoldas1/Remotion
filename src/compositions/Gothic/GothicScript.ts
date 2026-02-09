import { GothicDialogueProps } from "./GothicSchema";

// Define the shape of a script event
export interface GothicScriptEvent {
    startFrame: number;
    endFrame?: number; // Optional End Frame for Ranges
    // Any prop from GothicDialogueProps can be overridden here
    props: Partial<GothicDialogueProps> & {
        // Special overrides that aren't direct props but logical ones
        leftCharacterSrc?: string;
        rightCharacterSrc?: string;
    };
}

// The Master Script (Default Fallback)
export const DEFAULT_SCRIPT: GothicScriptEvent[] = [];

// Internal helper to resolving props for a single frame
const resolveScriptProps = (frame: number, baseProps: GothicDialogueProps) => {
    const script = (baseProps.script || DEFAULT_SCRIPT) as unknown as GothicScriptEvent[];
    let mergedProps = { ...baseProps };
    if (!script || script.length === 0) return { props: mergedProps, startFrame: 0 };

    // 1. State Events
    const stateEvents = script
        .filter(e => e.startFrame <= frame && (e.endFrame === undefined || e.endFrame === null))
        .sort((a, b) => a.startFrame - b.startFrame);

    stateEvents.forEach(event => {
        const { startFrame, endFrame, script: _ignored, props, ...rest } = event as any;
        mergedProps = { ...mergedProps, ...(props || rest) };
    });

    // 2. Range Events
    const rangeEvents = script
        .filter(e => e.startFrame <= frame && e.endFrame !== undefined && e.endFrame !== null && frame < e.endFrame)
        .sort((a, b) => a.startFrame - b.startFrame);

    rangeEvents.forEach(event => {
        const { startFrame, endFrame, script: _ignored, props, ...rest } = event as any;
        mergedProps = { ...mergedProps, ...(props || rest) };
    });

    const lastStateEventFrame = stateEvents[stateEvents.length - 1]?.startFrame || 0;
    const lastRangeEventFrame = rangeEvents.length > 0 ? rangeEvents[rangeEvents.length - 1].startFrame : 0;
    const currentEventStartFrame = Math.max(lastStateEventFrame, lastRangeEventFrame);

    return { props: mergedProps, startFrame: currentEventStartFrame };
};

// Exported Helper
export const getActiveScriptProps = (frame: number, baseProps: GothicDialogueProps): {
    props: GothicDialogueProps & { leftCharacterSrc?: string, rightCharacterSrc?: string },
    currentEventStartFrame: number,
    leftTriggerFrame: number,
    rightTriggerFrame: number
} => {

    // 1. Get current status
    const { props: currentProps, startFrame: currentStart } = resolveScriptProps(frame, baseProps);

    // 2. Recursive Look-back for Visual Continuity
    // If the character at 'frame' is the same as 'frame-1', we want the ORIGINAL start frame.
    const findVisualStart = (side: 'left' | 'right', currentSrc: string | undefined, currentStartFrame: number, depth = 0): number => {
        if (depth > 20) return currentStartFrame; // Safety break
        if (currentStartFrame <= 0) return 0;

        const prevFrame = currentStartFrame - 1;
        const { props: prevProps, startFrame: prevStart } = resolveScriptProps(prevFrame, baseProps);

        const prevSrc = side === 'left' ? prevProps.leftCharacterSrc : prevProps.rightCharacterSrc;
        const prevVisible = side === 'left' ? prevProps.leftPortraitVisible : prevProps.rightPortraitVisible;

        // If continuous (Same Src AND Visible), recurse
        // Note: Default src fallback logic must be consistent. 
        // If undefined, we assume default. But here we compare raw values.
        // Better to check effective equality.
        const effectiveCurrent = currentSrc || (side === 'left' ? "assets/gothic_carriage/download (1).png" : "assets/gothic_carriage/bananator-1770406168688.png");
        const effectivePrev = prevSrc || (side === 'left' ? "assets/gothic_carriage/download (1).png" : "assets/gothic_carriage/bananator-1770406168688.png");

        if (prevVisible && effectivePrev === effectiveCurrent) {
            return findVisualStart(side, currentSrc, prevStart, depth + 1);
        }

        return currentStartFrame;
    };

    const leftTriggerFrame = findVisualStart('left', currentProps.leftCharacterSrc, currentStart);
    const rightTriggerFrame = findVisualStart('right', currentProps.rightCharacterSrc, currentStart);

    return {
        props: currentProps,
        currentEventStartFrame: currentStart,
        leftTriggerFrame,
        rightTriggerFrame
    };
};
