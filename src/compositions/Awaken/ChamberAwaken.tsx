import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import '@fontsource/orbitron/900.css';

const TEXT = "Chamber is awaken";

export const ChamberAwaken: React.FC = () => {
    const frame = useCurrentFrame();

    // 1. Typewriter Effect
    const typeSpeed = 5; // Frames per char
    const charsVisible = Math.floor(frame / typeSpeed);
    const visibleText = TEXT.substring(0, charsVisible);
    const showCursor = Math.floor(frame / 15) % 2 === 0;

    return (
        <AbsoluteFill style={{ backgroundColor: 'black', overflow: 'hidden' }}>
            {/* Main Title */}
            <AbsoluteFill
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 10,
                }}
            >
                <h1
                    style={{
                        fontFamily: 'Orbitron, sans-serif',
                        fontWeight: 900,
                        fontSize: '80px',
                        color: '#fff',
                        textAlign: 'center',
                        textShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
                        whiteSpace: 'nowrap',
                        margin: 10,
                    }}
                >
                    {visibleText}
                    <span style={{
                        opacity: showCursor && charsVisible < TEXT.length + 20 ? 1 : 0,
                        color: '#00f3ff', // Cyan cursor
                        marginLeft: '-132px',
                        paddingLeft: '40px',
                        paddingRight: '0px',

                    }}>_</span>
                </h1>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

