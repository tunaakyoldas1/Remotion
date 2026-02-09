import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import '@fontsource/orbitron/700.css';
import '@fontsource/orbitron/900.css';
import { ProtocolSurvivalProps } from './schema';
import { UniversalDebugPanel } from '../../components/Debug/UniversalDebugPanel';
import { AssetBank } from '../../constants/AssetBank';
import { HologramWorld } from './HologramWorld';

const ProtocolTerminal: React.FC<ProtocolSurvivalProps> = (props) => {
    const {
        content,
        assets = AssetBank,
        debug,
        visual,
        // audio, // Removed unused audio prop destruct
        typography,
        layers,
    } = props;

    const {
        alertText = "THREAT LEVEL: CRITICAL",
        // protocolText = "Protocol One: Survival.", // Handled by custom logic now
        alertColor = "#ff0000",
        protocolColor = "#ffffff",
        flashSpeed = 15,
        // dataFlowSpeed = 1, // Removed
        hologramSize = 7,
        hologramY = 0,
        hologramX = 0,
        hologramRotationSpeed = 0.01,
        threatText = "THREAT DETECTED......",
        crawlerText = "MAWLER",
        crawlerSubText = "CLASS: HOSTILE",
        popupX = 50,
        popupY = 40,
        popupScale = 1,
        typingDuration = 30,
        vignetteIntensity = 0.8,
        vignetteRadius = 40,
        scanlineIntensity = 0.6,
        noiseIntensity = 0.35,
        chromaticAberrationIntensity = 0.5,
        // Canvas Config
        canvasWidth = '100vw',
        canvasHeight = '100vh',
        cameraPositionX = 0,
        cameraPositionY = 0,
        cameraPositionZ = 5,
        cameraFov = 50,
    } = content || {};

    // const { masterVolume = 1 } = audio || {}; // Removed unused
    const { primaryFont = assets.fonts.title } = typography || {};
    // const { filmGrainIntensity, globalVignette } = visual || {}; // Removed visual prop usage for these effects

    const { showUI = true } = debug as any || {};

    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Flash Logic for Alert
    const isAlertVisible = Math.floor(frame / flashSpeed) % 2 === 0;

    // Data Flow Animation Removed

    /*
const dataOffsetY = (frame * dataFlowSpeed) % height;
*/

    // Typewriter Logic for "Protocol One: Survival"
    const PART_1 = "Protocol One: ";
    const PART_2 = "Survival";

    let displayedProtocol = "";
    if (frame >= 30) {
        if (frame < 60) {
            // Type Part 1 over 30 frames (30-60)
            const progress = (frame - 30) / 30;
            const charCount = Math.floor(PART_1.length * progress);
            displayedProtocol = PART_1.substring(0, charCount);
        } else if (frame < 65) {
            // Pause (60-65)
            displayedProtocol = PART_1;
        } else if (frame < 75) {
            // Type Part 2 over 10 frames (65-75)
            const progress = (frame - 65) / 10;
            const charCount = Math.floor(PART_2.length * progress);
            displayedProtocol = PART_1 + PART_2.substring(0, charCount);
        } else {
            // Finished
            displayedProtocol = PART_1 + PART_2;
        }
    }

    // Breathing Effect (after typing finishes at frame 75)
    let breathingOpacity = 1;
    if (frame >= 75) {
        // oscillate between 0.4 and 1.0 (Stronger and Faster)
        breathingOpacity = 0.7 + Math.sin((frame - 75) / 4) * 0.3;
    }

    // Plasma TV Turn Off Effect & Scene Switching
    const TURN_OFF_START = 110;
    const HOLOGRAM_START = 135;

    let containerStyle: React.CSSProperties = {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
    };

    let whiteFlashOpacity = 0;

    if (frame >= TURN_OFF_START && frame < HOLOGRAM_START) {
        const turnOffFrame = frame - TURN_OFF_START;

        // Phase 1: Vertical Crush (Scale Y -> 0.01)
        const scaleY = Math.max(0.01, 1 - (turnOffFrame / 5)); // Fast crush in 5 frames

        // Phase 2: Horizontal Crush (Scale X -> 0)
        let scaleX = 1;
        if (turnOffFrame > 5) {
            scaleX = Math.max(0, 1 - ((turnOffFrame - 5) / 5));
        }

        // Phase 3: White Flash
        if (turnOffFrame > 8) {
            whiteFlashOpacity = Math.max(0, 1 - (turnOffFrame - 8) / 10);
        }

        containerStyle = {
            ...containerStyle,
            transform: `scale(${scaleX}, ${scaleY})`,
            backgroundColor: '#fff', // Flash source
            filter: `brightness(${1 + turnOffFrame}) contrast(2)`
        };
    }

    return (
        <AbsoluteFill style={{ backgroundColor: '#000', fontFamily: primaryFont }}>

            {/* SCENE 2: HOLOGRAM WORLD */}
            {frame >= HOLOGRAM_START && (
                <AbsoluteFill>
                    <div style={{
                        width: '100%',
                        height: '100%',
                        // Hologram Boot-up Effect
                        opacity: Math.min(1, (frame - HOLOGRAM_START) / 15), // Fade in over 15 frames
                        transform: `scaleY(${Math.min(1, (frame - HOLOGRAM_START) / 10)})`, // Vertical stretch open
                        filter: (frame - HOLOGRAM_START) < 10 ? 'blur(10px) brightness(2)' : 'none', // Initial flash/blur
                    }}>
                        <HologramWorld
                            baseColor={frame >= 201 ? assets.colors.brand.accent : assets.colors.brand.primary}
                            width={width}
                            height={height}
                            scale={hologramSize}
                            posY={hologramY}
                            posX={hologramX}
                            rotationSpeed={hologramRotationSpeed}
                            canvasWidth={canvasWidth}
                            canvasHeight={canvasHeight}
                            cameraPosition={[cameraPositionX, cameraPositionY, cameraPositionZ]}
                            cameraFov={cameraFov}
                        />
                    </div>
                    <div style={{
                        position: 'absolute',
                        bottom: 50, // Moved down (was 100)
                        width: '100%',
                        textAlign: 'center',
                    }}>
                        {/* Analyzing Threat Progress Bar */}
                        {/* Analyzing Threat Progress Bar - Ends at 200 */}
                        {(frame >= 150 && frame <= 200) && (
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 10
                            }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 15,
                                    fontSize: 24,
                                    letterSpacing: '0.2em',
                                    color: assets.colors.brand.primary,
                                    textShadow: `0 0 10px ${assets.colors.brand.primary}`,
                                    fontFamily: 'Orbitron',
                                    fontWeight: 700
                                }}>
                                    <span>ANALYZING THREAT...</span>
                                    <span>{Math.floor(((frame - 150) / 50) * 100)}%</span>
                                </div>
                                <div style={{
                                    width: 400,
                                    height: 4,
                                    backgroundColor: `${assets.colors.brand.primary}33`,
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        left: 0,
                                        top: 0,
                                        bottom: 0,
                                        width: `${((frame - 150) / 50) * 100}%`,
                                        backgroundColor: assets.colors.brand.primary,
                                        boxShadow: `0 0 10px ${assets.colors.brand.primary}`
                                    }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* THREAT DETECTED / CRAWLER POP-UP (Frame 201+) */}
                    {frame >= 201 && frame < 360 && (
                        (() => {
                            // ANIMATION LOGIC
                            const POPUP_START = 201;
                            const POPUP_END = 360;
                            const ENTRANCE_DURATION = 10;
                            const EXIT_DURATION = 10;

                            // Entrance (0 -> 1)
                            let animProgress = Math.min(1, (frame - POPUP_START) / ENTRANCE_DURATION);

                            // Exit (1 -> 0)
                            if (frame > POPUP_END - EXIT_DURATION) {
                                animProgress = Math.max(0, (POPUP_END - frame) / EXIT_DURATION);
                            }

                            // Simple smooth scale
                            const currentScale = popupScale * animProgress;
                            const currentOpacity = animProgress;

                            // Text Switching Logic
                            const SHOW_CRAWLER_AT = 286;
                            const showCrawler = frame >= SHOW_CRAWLER_AT;
                            const CRAWLER_ENTRANCE_DURATION = 10;
                            const crawlerAlpha = showCrawler ? Math.min(1, (frame - SHOW_CRAWLER_AT) / CRAWLER_ENTRANCE_DURATION) : 0;

                            return (
                                <div style={{
                                    position: 'absolute',
                                    top: `${popupY}%`,
                                    left: `${popupX}%`,
                                    transform: `translate(-50%, -50%) scale(${currentScale})`,
                                    opacity: currentOpacity,
                                    border: `2px solid ${assets.colors.brand.accent}`, // Red accent
                                    backgroundColor: `${assets.colors.brand.accent}22`, // Red tint
                                    padding: '40px 80px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 20,
                                    backdropFilter: 'blur(5px)'
                                }}>
                                    {/* Flashing Warning Icon or Border */}
                                    <div style={{
                                        fontSize: 60,
                                        color: assets.colors.brand.accent,
                                        fontWeight: 900,
                                        letterSpacing: '0.2em',
                                        textShadow: `0 0 20px ${assets.colors.brand.accent}`,
                                        textAlign: 'center',
                                        whiteSpace: 'nowrap',
                                        // Blink effect + Entrance Fade for CRAWLER
                                        opacity: showCrawler ? (crawlerAlpha * (0.6 + Math.sin(frame * 0.2) * 0.4)) : 1
                                    }}>
                                        {!showCrawler ? (
                                            // Typing effect for "THREAT DETECTED......"
                                            (() => {
                                                const text = threatText;
                                                // animate based on typingDuration
                                                const startFrame = POPUP_START + ENTRANCE_DURATION; // Start typing after entrance
                                                const progress = Math.max(0, Math.min(1, (frame - startFrame) / typingDuration));
                                                const charCount = Math.floor(text.length * progress);
                                                return text.substring(0, charCount);
                                            })()
                                        ) : (
                                            // Crawler Text
                                            crawlerText
                                        )}
                                    </div>

                                    {showCrawler && (
                                        <div style={{
                                            fontSize: 24,
                                            color: assets.colors.brand.accent,
                                            letterSpacing: '0.5em',
                                            opacity: crawlerAlpha * 0.8
                                        }}>
                                            {crawlerSubText}
                                        </div>
                                    )}
                                </div>
                            );
                        })()
                    )}
                </AbsoluteFill>
            )}  {/* SCENE 1: TERMINAL (Visible before transition ends) */}
            {
                frame < HOLOGRAM_START && (
                    <div style={containerStyle}>

                        {/* AUDIO: Voiceover Placeholder */}
                        {/* Assuming a voiceover file exists or will be added. Playing a beep for now if alert is visible */}
                        {/* Note: In a real scenario we'd use a specific voiceover file. using typing sound as placeholder if needed or silence */}


                        {/* BACKGROUND: Data Flow */}
                        {/* BACKGROUND: Data Flow - REMOVED per request */}
                        {layers?.showBackgroundLayer && (
                            <AbsoluteFill style={{ overflow: 'hidden', opacity: 0.3 }}>
                                {/* Data Text Removed */}

                                {/* Grid Layer 1 (Small / Fast) */}
                                <div style={{
                                    position: 'absolute', inset: -100, // Extend bounds for movement
                                    backgroundImage: `linear-gradient(${assets.colors.brand.primary}33 1px, transparent 1px),
                                linear-gradient(90deg, ${assets.colors.brand.primary}33 1px, transparent 1px)`,
                                    backgroundSize: '40px 40px',
                                    transform: 'perspective(500px) rotateX(60deg)',
                                    backgroundPosition: `0px ${frame * 0.5}px`, // Move forward
                                    opacity: 0.2
                                }} />

                                {/* Grid Layer 2 (Large / Slow - Depth) */}
                                <div style={{
                                    position: 'absolute', inset: -100,
                                    backgroundImage: `linear-gradient(${assets.colors.brand.secondary}33 1px, transparent 1px),
                                linear-gradient(90deg, ${assets.colors.brand.secondary}33 1px, transparent 1px)`,
                                    backgroundSize: '120px 120px',
                                    transform: 'perspective(300px) rotateX(60deg) translateY(50px)',
                                    backgroundPosition: `0px ${frame * 0.2}px`, // Parallax speed
                                    opacity: 0.1
                                }} />
                            </AbsoluteFill>
                        )}

                        {/* MIDDLEGROUND: Main Content */}
                        {layers?.showMiddlegroundLayer && (
                            <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>

                                {/* Alert Text */}
                                <h1 style={{
                                    color: alertColor,
                                    fontSize: 80,
                                    fontWeight: 900,
                                    margin: 0,
                                    textShadow: `0 0 20px ${alertColor}`,
                                    opacity: isAlertVisible ? 1 : 0.2,
                                    textAlign: 'center'
                                }}>
                                    {alertText}
                                </h1>

                                {/* Protocol Text */}
                                <h2 style={{
                                    color: protocolColor,
                                    marginTop: 20,
                                    fontSize: 40,
                                    letterSpacing: '0.2em',
                                    borderTop: `2px solid ${alertColor}`,
                                    paddingTop: 20,
                                    opacity: breathingOpacity, // Apply breathing effect
                                }}>
                                    {displayedProtocol}
                                    {/* Cursor */}
                                    {(frame >= 30 && frame < 85 && frame % 10 < 5) && <span style={{ color: alertColor }}>_</span>}
                                </h2>

                            </AbsoluteFill>
                        )}

                        {/* White Flash Overlay for Turn Off */}
                        {whiteFlashOpacity > 0 && (
                            <AbsoluteFill style={{ backgroundColor: 'white', opacity: whiteFlashOpacity, pointerEvents: 'none' }} />
                        )}

                        {/* Cinematic Effects */}
                        {/* 1. Global Vignette (Stronger & Tighter) */}
                        <AbsoluteFill
                            style={{
                                background: `radial-gradient(circle, transparent ${vignetteRadius}%, black 120%)`, // Uses dynamic radius
                                pointerEvents: 'none',
                                zIndex: 1000,
                                opacity: vignetteIntensity // Uses dynamic intensity
                            }}
                        />

                        {/* 2. Scanlines (CRT Effect - Visible) */}
                        <AbsoluteFill
                            style={{
                                background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.4))', // Darker lines
                                backgroundSize: '100% 4px',
                                pointerEvents: 'none',
                                zIndex: 1001,
                                opacity: scanlineIntensity // Uses dynamic intensity
                            }}
                        />

                        {/* 3. Chromatic Aberration (Stronger Color Shift) */}
                        <AbsoluteFill
                            style={{
                                boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)', // Stronger inner shadow
                                pointerEvents: 'none',
                                zIndex: 1002,
                                mixBlendMode: 'color-dodge', // Changed blending mode for visibility
                                background: 'linear-gradient(90deg, rgba(255,0,0,0.1), rgba(0,255,0,0.02), rgba(0,0,255,0.1))', // Stronger RGB edges
                                opacity: chromaticAberrationIntensity // Uses dynamic intensity
                            }}
                        />

                        {/* 4. Animated Film Grain / Noise (High Visibility) */}
                        {noiseIntensity > 0 && (
                            <AbsoluteFill
                                style={{
                                    zIndex: 1003,
                                    opacity: noiseIntensity, // Uses dynamic intensity
                                    pointerEvents: 'none',
                                    mixBlendMode: 'overlay',
                                }}
                            >
                                <svg width='100%' height='100%' xmlns='http://www.w3.org/2000/svg'>
                                    <filter id='noiseFilter'>
                                        <feTurbulence
                                            type='fractalNoise'
                                            baseFrequency='0.65' // Coarser noise 
                                            numOctaves='3'
                                            stitchTiles='stitch'
                                            seed={frame % 100}
                                        />
                                    </filter>
                                    <rect width='100%' height='100%' filter='url(#noiseFilter)' />
                                </svg>
                            </AbsoluteFill>
                        )}


                        {/* DEBUG UI */}
                        {layers?.showUILayer && showUI && (
                            <>
                                {/* @ts-ignore */}
                                <UniversalDebugPanel {...debug} />

                                {/* Save Config Button */}
                                <button
                                    onClick={() => {
                                        // @ts-ignore
                                        const configToSave = JSON.stringify(content, null, 2);
                                        navigator.clipboard.writeText(configToSave).then(() => {
                                            alert("Configuration copied to clipboard! Paste it into Root.tsx defaultProps.");
                                        }).catch(err => {
                                            console.error('Failed to copy: ', err);
                                            // Fallback for some environments
                                            console.log("CONFIG:", configToSave);
                                            alert("Check console for config JSON.");
                                        });
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: 20,
                                        right: 20,
                                        zIndex: 10000,
                                        padding: '10px 20px',
                                        backgroundColor: assets.colors.brand.primary,
                                        color: '#000',
                                        border: 'none',
                                        fontFamily: 'Orbitron',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}
                                >
                                    Save Config
                                </button>
                            </>
                        )}

                    </div>
                )
            }

        </AbsoluteFill >
    );
};

export default ProtocolTerminal;
