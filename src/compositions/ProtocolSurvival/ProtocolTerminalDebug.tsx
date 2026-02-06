
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const ProtocolTerminalDebug: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: '#333' }}>
            <h1 style={{ color: 'white', textAlign: 'center', marginTop: 100 }}>DEBUG VIEW</h1>

            {/* 1. Global Vignette (Stronger & Tighter) */}
            <AbsoluteFill
                style={{
                    background: 'radial-gradient(circle, transparent 40%, black 120%)',
                    pointerEvents: 'none',
                    zIndex: 1000,
                    opacity: 0.8
                }}
            />

            {/* 2. Scanlines (CRT Effect - Visible) */}
            <AbsoluteFill
                style={{
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.4))',
                    backgroundSize: '100% 4px',
                    pointerEvents: 'none',
                    zIndex: 1001,
                    opacity: 0.6
                }}
            />

            {/* 3. Chromatic Aberration (Stronger Color Shift) */}
            <AbsoluteFill
                style={{
                    boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)',
                    pointerEvents: 'none',
                    zIndex: 1002,
                    mixBlendMode: 'color-dodge',
                    background: 'linear-gradient(90deg, rgba(255,0,0,0.1), rgba(0,255,0,0.02), rgba(0,0,255,0.1))',
                    opacity: 0.5
                }}
            />

            {/* 4. Animated Film Grain / Noise (High Visibility) */}
            <AbsoluteFill
                style={{
                    zIndex: 1003,
                    opacity: 0.35,
                    pointerEvents: 'none',
                    mixBlendMode: 'overlay',
                }}
            >
                <svg width='100%' height='100%' xmlns='http://www.w3.org/2000/svg'>
                    <filter id='noiseFilter'>
                        <feTurbulence
                            type='fractalNoise'
                            baseFrequency='0.65'
                            numOctaves='3'
                            stitchTiles='stitch'
                            seed={frame % 100}
                        />
                    </filter>
                    <rect width='100%' height='100%' filter='url(#noiseFilter)' />
                </svg>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
