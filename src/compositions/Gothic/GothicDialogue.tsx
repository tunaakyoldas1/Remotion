import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, spring, random, Video } from "remotion";
import React from "react";
import { GothicDialogueProps } from "./GothicSchema";

// --- Types ---
interface CharacterProps {
    src: string;
    isActive: boolean;
    isVisible: boolean;
    side: "left" | "right";
    xOffset: number;
    yOffset: number;
    scale: number;
    rotation: number;
    zIndex: number;
    breathingIntensity: number;
    triggerFrame: number; // For relative animation start
}

// --- Components ---

const GothicOverlay: React.FC = () => {
    return (
        <AbsoluteFill style={{
            zIndex: 10,
            pointerEvents: 'none'
        }}>
            {/* Grain Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.15,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                mixBlendMode: 'overlay'
            }} />
            {/* Vignette for darker mood */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle, rgba(0,0,0,0) 60%, rgba(0,0,0,0.8) 100%)',
                zIndex: 1
            }} />
        </AbsoluteFill>
    );
};

const Character: React.FC<CharacterProps> = ({ src, isActive, isVisible, side, xOffset, yOffset, scale, rotation, zIndex, breathingIntensity, triggerFrame }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (!isVisible) return null;

    // Relative frame for entrance animation
    const relativeFrame = Math.max(0, frame - triggerFrame);

    const opacity = spring({
        frame: relativeFrame, // Use relative frame!
        fps,
        config: { damping: 200 },
        durationInFrames: 30
    });

    const breathingOffset = Math.sin(frame / (fps * 2)) * (breathingIntensity * 20);

    const activeScale = isActive ? 1.05 : 1;
    const finalScale = scale * activeScale;
    const filter = isActive ? 'brightness(1) contrast(1.1)' : 'brightness(0.4) contrast(0.9) grayscale(0.5)';

    return (
        <div style={{
            position: 'absolute',
            bottom: 0,
            [side]: '10%',
            height: '85%',
            width: '40%',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            transform: `translate(${side === 'left' ? xOffset : -xOffset}%, ${-yOffset}%) rotate(${rotation}deg) scale(${finalScale})`,
            transition: 'transform 0.5s ease-out, filter 0.5s ease-out',
            filter: filter,
            zIndex: zIndex,
            opacity: opacity
        }}>
            <div style={{
                width: '100%',
                height: '100%',
                transform: `translateY(${breathingOffset}px)`,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
            }}>
                <Img
                    src={staticFile(src)}
                    style={{
                        maxHeight: '100%',
                        maxWidth: '100%',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0px 0px 20px rgba(0,0,0,0.8))'
                    }}
                />
            </div>
        </div>
    );
};

const DialogueBar: React.FC<{
    text: string;
    characterName?: string;
    isVisible: boolean;
    posX: number;
    posY: number;
    scale: number;
    width: number;
    height: number;
    typingSpeed: number;
    entranceDelay: number;
    boxOriginSide: "left" | "right";
    mysticEffectIntensity: number;
    fontSize: number;
    fontFamily: string;
    textOffsetX: number;
    textOffsetY: number;
    typingStartFrameOverride?: number; // New prop for script-based reset
    typingDelay: number; // Add this
}> = ({
    text, characterName, isVisible, posX, posY, scale, width, height, typingSpeed, entranceDelay, boxOriginSide, mysticEffectIntensity,
    fontSize, fontFamily, textOffsetX, textOffsetY, typingStartFrameOverride, typingDelay
}) => {
        const frame = useCurrentFrame();
        const { fps } = useVideoConfig();

        const revealFrame = Math.max(0, frame - entranceDelay);

        const reveal = spring({
            frame: revealFrame,
            fps,
            config: { damping: 15, stiffness: 100 },
            durationInFrames: 25
        });

        // Typing Logic
        // Base start is either Override (Event Start) or EntranceDelay (Global)
        const baseStart = typingStartFrameOverride !== undefined ? typingStartFrameOverride : (entranceDelay + 10);
        // Add specific typing delay
        const startFrame = baseStart + typingDelay;

        const typingFrame = Math.max(0, frame - startFrame);
        const charsShown = Math.floor(typingFrame * typingSpeed);
        const textToShow = text.slice(0, charsShown);

        const cursorVisible = frame % 20 < 10;

        if (!isVisible) return null;

        const slideOffset = (1 - reveal) * (boxOriginSide === 'left' ? -50 : 50);

        const isMystic = mysticEffectIntensity > 0;

        // Jitter function
        const jitter = (seed: number, amp: number) => {
            return (random(seed + frame) - 0.5) * amp * mysticEffectIntensity;
        };

        return (
            <div style={{
                position: 'absolute',
                top: `${posY}%`,
                left: `${posX}%`,
                transform: `translateX(calc(-50% + ${slideOffset}px)) scale(${scale})`,
                opacity: reveal,
                width: `${width}%`,
                height: `${height}%`,
                zIndex: 100,
                fontFamily: fontFamily,
            }}>

                {/* Mystic Layers (Behind Main Box) */}
                {isMystic && (
                    <>
                        <div style={{
                            position: 'absolute',
                            top: jitter(100, 10),
                            left: jitter(101, 10),
                            width: '100%',
                            height: '100%',
                            backgroundColor: 'rgba(120, 20, 20, 0.4)',
                            clipPath: 'polygon(2% 0%, 98% 2%, 100% 90%, 95% 100%, 0% 95%)',
                            zIndex: -1,
                            filter: 'blur(4px)',
                            transform: `scale(${1 + jitter(102, 0.05)}) rotate(${jitter(103, 2)}deg)`,
                            mixBlendMode: 'screen'
                        }} />

                        <div style={{
                            position: 'absolute',
                            top: jitter(200, 5),
                            left: jitter(201, 5),
                            width: '100%',
                            height: '100%',
                            border: '2px solid rgba(200, 255, 255, 0.3)',
                            clipPath: 'polygon(2% 0%, 98% 2%, 100% 90%, 95% 100%, 0% 95%)',
                            zIndex: -1,
                            transform: `scale(${1.02 + jitter(202, 0.03)})`,
                            opacity: 0.6 + jitter(204, 0.4)
                        }} />
                    </>
                )}

                {/* Main Container */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#110a0a',
                    clipPath: 'polygon(2% 0%, 98% 2%, 100% 90%, 95% 100%, 0% 95%)',
                    boxShadow: isMystic ? '0 0 50px rgba(100,0,0,0.5)' : '0 0 30px rgba(0,0,0,0.9)',
                }}>
                    <div style={{
                        position: 'absolute',
                        top: '4px',
                        left: '4px',
                        right: '4px',
                        bottom: '4px',
                        backgroundColor: '#1d1212',
                        clipPath: 'polygon(2% 0%, 98% 2%, 100% 90%, 95% 100%, 0% 95%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        padding: '2rem 4rem',
                    }}>
                        {/* Character Name Tag */}
                        {characterName && (
                            <div style={{
                                position: 'absolute',
                                top: '-20px',
                                left: boxOriginSide === 'left' ? '10%' : 'auto',
                                right: boxOriginSide === 'right' ? '10%' : 'auto',
                                backgroundColor: '#4a0e0e',
                                padding: '5px 20px',
                                color: '#dccaab',
                                fontWeight: 'bold',
                                fontSize: '24px',
                                fontFamily: '"Cinzel", serif',
                                clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                                boxShadow: '0 5px 10px rgba(0,0,0,0.5)',
                                letterSpacing: '2px',
                                opacity: reveal,
                                transform: `translateY(${(1 - reveal) * 20}px)`
                            }}>
                                {characterName}
                            </div>
                        )}

                        {/* Text Content */}
                        <p style={{
                            color: isMystic ? '#ffeebb' : '#dccaab', // Slightly brighter text
                            fontSize: `${fontSize}px`,
                            lineHeight: '1.4',
                            margin: 0,
                            textShadow: isMystic ? '0 0 10px rgba(255,200,200,0.5)' : '0 2px 4px rgba(0,0,0,0.8)',
                            transform: `translate(${textOffsetX}px, ${textOffsetY}px)`,
                        }}>
                            {textToShow}
                            <span style={{ opacity: cursorVisible ? 1 : 0 }}>|</span>
                        </p>
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    top: '-10px',
                    right: boxOriginSide === 'left' ? '10%' : 'auto',
                    left: boxOriginSide === 'right' ? '10%' : 'auto',
                    width: '50px',
                    height: '50px',
                    background: '#7a0e0e',
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    transform: `rotate(${boxOriginSide === 'left' ? 15 : -15}deg)`,
                    zIndex: -1
                }} />
            </div>
        );
    };

import { getActiveScriptProps } from "./GothicScript"; // Import script engine

export const GothicDialogue: React.FC<GothicDialogueProps> = (props) => {
    const frame = useCurrentFrame();

    // 1. Calculate Scripted Props
    // This merges the static props (from Root.tsx) with the time-based overrides from GothicScript.ts
    // result includes standard props + special src overrides
    // Returns { props: MergedProps, currentEventStartFrame: number, leftTriggerFrame, rightTriggerFrame }
    const { props: scriptedProps, currentEventStartFrame, leftTriggerFrame, rightTriggerFrame } = getActiveScriptProps(frame, props);

    // Destructure from the MERGED scriptedProps, not the raw props
    const {
        leftPortraitVisible,
        leftPortraitActive,
        leftPortraitX,
        leftPortraitY,
        leftPortraitScale,
        leftPortraitRotation,
        leftPortraitZIndex,

        rightPortraitVisible,
        rightPortraitActive,
        rightPortraitX,
        rightPortraitY,
        rightPortraitScale,
        rightPortraitRotation,
        rightPortraitZIndex,

        dialogueText,
        characterName,
        dialogueVisible,
        typingSpeed,
        typingDelay,

        dialogueBoxX,
        dialogueBoxY,
        dialogueBoxScale,
        dialogueBoxWidth,
        dialogueBoxHeight,

        dialogueFontSize,
        dialogueFontFamily,
        dialogueTextOffsetX,
        dialogueTextOffsetY,

        // Global Layout
        layoutX,
        layoutY,
        layoutScale,

        // Animation
        breathingIntensity,
        entranceDelay,
        mysticEffectIntensity,
    } = scriptedProps;

    // Handle Image Sources (Script can override, otherwise defaults)
    const leftSrc = scriptedProps.leftCharacterSrc || "assets/gothic_carriage/download (1).png";
    const rightSrc = scriptedProps.rightCharacterSrc || "assets/gothic_carriage/bananator-1770406168688.png";

    // Determine active side for "Relationship" awareness
    const activeSide = leftPortraitActive ? 'left' : (rightPortraitActive ? 'right' : 'left');

    return (
        <AbsoluteFill style={{ backgroundColor: '#000' }}>
            {/* Main Background Video */}
            <Video
                src={staticFile("assets/gothic_carriage/GothicCarriage-1.mp4")}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0,
                    filter: 'brightness(0.9) contrast(1.1)'
                }}
            />

            {/* Texture Overlay (Grain + Vignette) */}
            <GothicOverlay />

            {/* Global Layout Container */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                transform: `translate(${layoutX}%, ${layoutY}%) scale(${layoutScale})`,
                transformOrigin: 'center center',
            }}>
                {/* Left Character */}
                {/* KEY added to force re-mount transition when SRC changes */}
                <Character
                    key={`left-${leftSrc}`}
                    src={leftSrc}
                    isActive={leftPortraitActive}
                    isVisible={leftPortraitVisible}
                    side="left"
                    xOffset={leftPortraitX}
                    yOffset={leftPortraitY}
                    scale={leftPortraitScale}
                    rotation={leftPortraitRotation}
                    zIndex={leftPortraitZIndex}
                    breathingIntensity={breathingIntensity}
                    triggerFrame={leftTriggerFrame} // Animation starts at VISUAL START
                />

                {/* Right Character */}
                {/* KEY added to force re-mount transition when SRC changes */}
                <Character
                    key={`right-${rightSrc}`}
                    src={rightSrc}
                    isActive={rightPortraitActive}
                    isVisible={rightPortraitVisible}
                    side="right"
                    xOffset={rightPortraitX}
                    yOffset={rightPortraitY}
                    scale={rightPortraitScale}
                    rotation={rightPortraitRotation}
                    zIndex={rightPortraitZIndex}
                    breathingIntensity={breathingIntensity}
                    triggerFrame={rightTriggerFrame} // Animation starts at VISUAL START
                />

                <DialogueBar
                    text={dialogueText}
                    characterName={characterName}
                    isVisible={dialogueVisible}
                    posX={dialogueBoxX}
                    posY={dialogueBoxY}
                    scale={dialogueBoxScale}
                    width={dialogueBoxWidth}
                    height={dialogueBoxHeight}
                    typingSpeed={typingSpeed}
                    entranceDelay={entranceDelay}
                    // Typing Logic Override:
                    // Treat the actual start frame of this script event as the logical "0" for typing
                    // but we pass it as a special prop or handle logic inside.
                    // For simplicity, let's pass a computed 'textFrame' to logic?
                    // Actually, DialogueBar uses absolute frame. We can adjust the entranceDelay prop!
                    // If we say entranceDelay = currentEventStartFrame, then frame - entranceDelay will be relative time 0.
                    // BUT entranceDelay was meant for animation start.
                    // We need a separate 'typingResetFrame'.
                    typingStartFrameOverride={currentEventStartFrame}
                    typingDelay={typingDelay || 0}

                    boxOriginSide={activeSide}
                    mysticEffectIntensity={mysticEffectIntensity}
                    fontSize={dialogueFontSize}
                    fontFamily={dialogueFontFamily}
                    textOffsetX={dialogueTextOffsetX}
                    textOffsetY={dialogueTextOffsetY}
                />
            </div>
        </AbsoluteFill>
    );
};
