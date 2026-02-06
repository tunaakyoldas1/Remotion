import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, random } from "remotion";
import React, { useMemo } from "react";

const Rain: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();

    // Create consistent random drops
    const drops = useMemo(() => {
        return new Array(100).fill(0).map((_, i) => ({
            x: random(i) * width,
            y: random(i + 100) * height,
            speed: 20 + random(i + 200) * 30,
            length: 15 + random(i + 300) * 20,
            opacity: 0.3 + random(i + 400) * 0.4
        }));
    }, [width, height]);

    return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
            {drops.map((drop, i) => {
                const y = (drop.y + frame * drop.speed) % height;
                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: drop.x,
                            top: y,
                            width: 2,
                            height: drop.length,
                            backgroundColor: 'rgba(200, 200, 255, ' + drop.opacity + ')',
                            transform: 'rotate(10deg)',
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

export const GothicCarriage: React.FC = () => {
    const frame = useCurrentFrame();

    // Background Zoom Loop (Dolly Forward Effect)
    const zoomDuration = 100;
    const zoomLoop = frame % zoomDuration;
    const scale = interpolate(zoomLoop, [0, zoomDuration], [1, 1.3]);
    const opacity = interpolate(zoomLoop, [0, zoomDuration * 0.1, zoomDuration * 0.8, zoomDuration], [0, 1, 1, 0]);

    // We layer two backgrounds to crossfade the loop
    const zoomLoop2 = (frame + zoomDuration / 2) % zoomDuration;
    const scale2 = interpolate(zoomLoop2, [0, zoomDuration], [1, 1.3]);
    const opacity2 = interpolate(zoomLoop2, [0, zoomDuration * 0.1, zoomDuration * 0.8, zoomDuration], [0, 1, 1, 0]);


    // Carriage Shake/Bob - Complex noise for cobblestones
    // Base rolling motion
    const baseBob = Math.sin(frame * 0.3) * 3;
    // Rapid vibration from stones
    const vibration = Math.sin(frame * 2.5) * 1.5 + Math.cos(frame * 4) * 1;
    const bob = baseBob + vibration;

    // Sway/Rocking
    const sway = Math.sin(frame * 0.15) * 2 + Math.cos(frame * 0.5) * 1;
    const rotate = Math.sin(frame * 0.1) * 0.5; // Slight rotation

    // Lightning
    const lightningChance = random(Math.floor(frame / 10)); // Change seed every 10 frames
    const isLightning = lightningChance > 0.95 && (frame % 5 < 3); // Short flashes

    return (
        <AbsoluteFill style={{ backgroundColor: '#050505', fontFamily: 'serif' }}>
            {/* Moving Background Layer */}
            <AbsoluteFill style={{ overflow: 'hidden' }}>
                <Img
                    src={staticFile("assets/gothic_carriage/background.png")}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: `scale(${scale})`,
                        opacity: opacity
                    }}
                />
                <Img
                    src={staticFile("assets/gothic_carriage/background.png")}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: `scale(${scale2})`,
                        opacity: opacity2
                    }}
                />
            </AbsoluteFill>

            {/* Dark Vignette & color grade */}
            <AbsoluteFill style={{
                background: 'radial-gradient(circle, transparent 20%, black 120%)',
                opacity: 0.7
            }} />
            <AbsoluteFill style={{
                backgroundColor: '#1a1025',
                opacity: 0.3,
                mixBlendMode: 'overlay'
            }} />

            {/* Carriage Layer */}
            <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Img
                    src={staticFile("assets/gothic_carriage/carriage.png")}
                    style={{
                        width: '35%', // Smaller for depth
                        marginTop: '15%', // Adjusted for low angle/distance
                        transform: `translateY(${bob}px) translateX(${sway}px) rotate(${rotate}deg)`,
                        // excessive constraint: Darkest Dungeon style is dark, gritty, high contrast, low saturation
                        filter: 'contrast(1.4) brightness(0.6) saturate(0.2) sepia(0.2)',
                    }}
                />
            </AbsoluteFill>

            {/* Audio Layers */}
            <Audio src={staticFile("horses-galloping-sound-effect-359257.mp3")} loop volume={0.5} />
            <Audio src={staticFile("wind.mp3")} loop volume={0.3} />
            {isLightning && (
                <>
                    <Audio src={staticFile("thunder-sound-375727.mp3")} volume={0.8} />
                    <Audio src={staticFile("lightning-strike-386161.mp3")} volume={0.6} />
                </>
            )}

            {/* Rain */}
            <Rain />

            {/* Lightning Overlay */}
            <AbsoluteFill style={{
                backgroundColor: 'white',
                opacity: isLightning ? 0.4 : 0,
                mixBlendMode: 'overlay'
            }} />

        </AbsoluteFill>
    );
};
