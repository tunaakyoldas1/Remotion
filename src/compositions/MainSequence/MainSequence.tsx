import React from 'react';
import { Sequence, AbsoluteFill } from 'remotion';
import HologramTerminal from '../Hologram/HologramTerminal';
import { ChamberAwaken } from '../Awaken/ChamberAwaken';

export const MainSequence: React.FC = () => {
    // Timing calculation
    // Script is longer now (approx 680 chars)
    // 680 * 1.3 ≈ 884 frames
    // We want to hold the "Prepare yourselves." message for a bit.
    // Let's set the cut at frame 1050.

    const cutFrame = 1050; // Terminal ends, Black screen starts.

    return (
        <AbsoluteFill style={{ backgroundColor: 'black' }}>
            {/* Sequence 1: Hologram Terminal */}
            <Sequence from={0} durationInFrames={cutFrame}>
                <HologramTerminal />
            </Sequence>

            {/* Sequence 2: Chamber Awaken (Black Screen Typewriter) */}
            <Sequence from={cutFrame}>
                <ChamberAwaken />
            </Sequence>
        </AbsoluteFill>
    );
};
