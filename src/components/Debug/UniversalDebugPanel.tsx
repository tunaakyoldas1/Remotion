import React from 'react';
import { AbsoluteFill, useVideoConfig, useCurrentFrame } from 'remotion';
import { DebugProps } from '../../types/schemas/DebugSchema';

export const UniversalDebugPanel: React.FC<DebugProps> = (props) => {
    const {
        showDebugPanel,
        showSafeZones,
        showGrid,
        showPerfStats,
        showMobileGuides,
        showCrosshair
    } = props;
    const { width, height, fps } = useVideoConfig();
    const frame = useCurrentFrame();

    if (!showDebugPanel) return null;

    const colorPrimary = "#00ff00"; // Hacker Green
    const colorSecondary = "rgba(0, 255, 0, 0.3)";

    return (
        <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 9999 }}>

            {/* Safe Zones (Title Safe 90%, Action Safe 95%) */}
            {showSafeZones && (
                <>
                    {/* Action Safe (5% margin) */}
                    <div style={{
                        position: 'absolute',
                        top: '5%', left: '5%', right: '5%', bottom: '5%',
                        border: `2px solid ${colorSecondary}`,
                        boxSizing: 'border-box'
                    }} />
                    <div style={{ position: 'absolute', top: '5%', left: '5.5%', color: colorSecondary, fontSize: 10, fontFamily: 'monospace' }}>ACTION SAFE</div>

                    {/* Title Safe (10% margin) */}
                    <div style={{
                        position: 'absolute',
                        top: '10%', left: '10%', right: '10%', bottom: '10%',
                        border: `2px solid ${colorPrimary}`,
                        boxSizing: 'border-box'
                    }} />
                    <div style={{ position: 'absolute', top: '10%', left: '10.5%', color: colorPrimary, fontSize: 10, fontFamily: 'monospace' }}>TITLE SAFE</div>
                </>
            )}

            {/* Rule of Thirds Grid */}
            {showGrid && (
                <>
                    {/* Vertical Lines */}
                    <div style={{ position: 'absolute', left: '33.33%', top: 0, bottom: 0, width: 1, background: colorSecondary }} />
                    <div style={{ position: 'absolute', left: '66.66%', top: 0, bottom: 0, width: 1, background: colorSecondary }} />

                    {/* Horizontal Lines */}
                    <div style={{ position: 'absolute', top: '33.33%', left: 0, right: 0, height: 1, background: colorSecondary }} />
                    <div style={{ position: 'absolute', top: '66.66%', left: 0, right: 0, height: 1, background: colorSecondary }} />
                </>
            )}

            {/* Mobile Guides (9:16) */}
            {showMobileGuides && (
                <div style={{
                    position: 'absolute',
                    left: '50%', top: 0, bottom: 0,
                    width: (height * 9) / 16,
                    transform: 'translateX(-50%)',
                    borderLeft: `1px dashed ${colorPrimary}`,
                    borderRight: `1px dashed ${colorPrimary}`,
                    boxShadow: `inset 0 0 20px ${colorSecondary}`,
                    pointerEvents: 'none',
                    opacity: 0.5
                }}>
                    <div style={{ position: 'absolute', top: 10, left: 5, color: colorPrimary, fontSize: 10, fontFamily: 'monospace' }}>9:16 MOBILE</div>
                </div>
            )}

            {/* Crosshair */}
            {showCrosshair && (
                <>
                    <div style={{ position: 'absolute', left: '50%', top: '45%', bottom: '45%', width: 1, background: colorPrimary, opacity: 0.7 }} />
                    <div style={{ position: 'absolute', top: '50%', left: '45%', right: '45%', height: 1, background: colorPrimary, opacity: 0.7 }} />
                    <div style={{
                        position: 'absolute', left: '50%', top: '50%',
                        width: 20, height: 20,
                        border: `1px solid ${colorPrimary}`,
                        borderRadius: '50%',
                        transform: 'translate(-50%, -50%)',
                        opacity: 0.7
                    }} />
                </>
            )}

            {/* Perf Stats / Info Box */}
            {showPerfStats && (
                <div style={{
                    position: 'absolute',
                    bottom: 20,
                    right: 20,
                    background: 'rgba(0, 0, 0, 0.8)',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: `1px solid ${colorPrimary}`,
                    color: colorPrimary,
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    minWidth: '120px'
                }}>
                    <div>FRAME: {frame}</div>
                    <div>TIME: {(frame / fps).toFixed(2)}s</div>
                    <div>RES: {width}x{height} @ {fps}fps</div>
                </div>
            )}
        </AbsoluteFill>
    );
};
