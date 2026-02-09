import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { BioScanProps } from "./CrawlerSchema";

type BioScanComponentProps = BioScanProps & {
    durationInFrames?: number;
};

export const BioScanPopup: React.FC<BioScanComponentProps> = ({
    scanTitle,
    scanLines,
    primaryColor,
    alertColor,
    backgroundColor,
    typingSpeed,
    positionX,
    positionY,
    boxScale,
    width,
    fontSize,
    durationInFrames
}) => {
    const frame = useCurrentFrame();

    // Calculate Opacity for Fade In/Out
    // Fade In: 0 -> 10 frames
    // Fade Out: (duration - 10) -> duration
    const opacity = durationInFrames ? interpolate(
        frame,
        [0, 10, durationInFrames - 10, durationInFrames],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    ) : 1;

    // Cumulative logic for variable speeds
    let accumulatedFrames = 0;

    return (
        <AbsoluteFill style={{
            justifyContent: 'flex-start',
            alignItems: 'flex-end',
            padding: '5%',
            pointerEvents: 'none',
            opacity: opacity
        }}>
            <div style={{
                position: 'absolute',
                top: `${positionY}%`,
                right: `${positionX}%`,
                width: `${width || 450}px`,
                transform: `scale(${boxScale || 1})`,
                transformOrigin: 'top right',
                backgroundColor: backgroundColor,
                backdropFilter: 'blur(4px)',
                border: `1px solid ${primaryColor}`,
                color: primaryColor,
                fontFamily: 'Orbitron, sans-serif',
                padding: '20px',
                boxShadow: `0 0 15px ${primaryColor}4D, inset 0 0 20px ${primaryColor}1A`,
                textShadow: `0 0 3px ${primaryColor}CC`,
                whiteSpace: 'pre-wrap',
                lineHeight: '1.4',
                clipPath: 'polygon(0 0, 100% 0, 100% 90%, 95% 100%, 0 100%)'
            }}>
                {/* Title Section */}
                <div style={{
                    fontWeight: 'bold',
                    marginBottom: '15px',
                    fontSize: `${(fontSize || 20) * 1.4}px`,
                    letterSpacing: '5px', // Increased spacing like Protocol
                    borderBottom: `2px solid ${primaryColor}`, // Thicker border
                    paddingBottom: '10px',
                    textAlign: 'center',
                    textShadow: `0 0 10px ${primaryColor}, 0 0 20px ${primaryColor}`, // Stronger glow
                    filter: 'drop-shadow(0 0 5px rgba(255,0,0,0.5))'
                }}>
                    {/* Title uses global speed for now */}
                    {(() => {
                        const titleText = typeof scanTitle === 'string' ? scanTitle : scanTitle.text;
                        const titleColor = (typeof scanTitle === 'object' && scanTitle.color) ? scanTitle.color : primaryColor;
                        const titleSpeed = (typeof scanTitle === 'object' && scanTitle.typingSpeed) ? scanTitle.typingSpeed : typingSpeed;

                        const titleDuration = titleText.length / (titleSpeed || 1);
                        const charsToShow = Math.floor(frame * (titleSpeed || 1));

                        accumulatedFrames += titleDuration; // Add title time to accumulation

                        return <div style={{ color: titleColor }}>{titleText.slice(0, charsToShow)}</div>;
                    })()}
                </div>

                <div style={{ fontFamily: 'Roboto Mono, monospace', fontSize: `${fontSize || 20}px` }}>
                    {scanLines.map((line, index) => {
                        // Props
                        const speed = line.typingSpeed || typingSpeed;
                        const text = line.text;
                        const font = line.font || 'Roboto Mono';
                        const color = line.color || (line.text.startsWith(">>") ? alertColor : primaryColor);
                        // Size override could go here too

                        // Logic
                        const duration = text.length / speed;
                        const startFrame = accumulatedFrames;
                        accumulatedFrames += duration; // Increment for next line

                        if (frame < startFrame) return null; // Not yet started

                        const visibleChars = Math.floor((frame - startFrame) * speed);
                        const isDone = frame >= (startFrame + duration);

                        return (
                            <div key={index} style={{
                                fontFamily: font === 'Orbitron' ? 'Orbitron, sans-serif' : 'Roboto Mono, monospace',
                                color: color
                            }}>
                                {text.slice(0, isDone ? text.length : visibleChars)}
                                {!isDone && <span style={{ opacity: 0 }}>|</span>}
                            </div>
                        );
                    })}
                </div>

                {/* Technical Decorations */}
                <div style={{
                    position: 'absolute',
                    top: '0px',
                    left: '0px',
                    width: '30px',
                    height: '2px',
                    backgroundColor: primaryColor,
                    boxShadow: `0 0 10px ${primaryColor}`
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '0px',
                    right: '30px', /* Adjusted for clip-path */
                    width: '30px',
                    height: '2px',
                    backgroundColor: primaryColor,
                    boxShadow: `0 0 10px ${primaryColor}`
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '0px',
                    right: '0px',
                    width: '5px',
                    height: '5px',
                    backgroundColor: primaryColor,
                    boxShadow: `0 0 10px ${primaryColor}`
                }} />

                {/* SAVE CONFIG BUTTON */}
                <button
                    onClick={(e) => {
                        e.stopPropagation(); // Prevent interfering with any other interactions

                        // Construct the config object to match Root.tsx format
                        const configToSave = {
                            scanTitle: (typeof scanTitle === 'string' ? scanTitle : scanTitle),
                            scanLines,
                            primaryColor,
                            alertColor,
                            backgroundColor,
                            typingSpeed,
                            positionX,
                            positionY,
                            boxScale,
                            width,
                            fontSize
                        };

                        navigator.clipboard.writeText(JSON.stringify(configToSave, null, 2)).then(() => {
                            alert("✅ Configuration copied to clipboard!\n\nPaste this into Root.tsx inside 'defaultProps'.");
                        }).catch(err => {
                            console.error('Failed to copy: ', err);
                            alert("❌ Failed to copy. Check console.");
                        });
                    }}
                    style={{
                        position: 'absolute',
                        top: '-30px',
                        right: '0',
                        backgroundColor: primaryColor,
                        color: backgroundColor, // High contrast
                        border: 'none',
                        padding: '5px 10px',
                        fontFamily: 'Orbitron, sans-serif',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0 100%, 0 40%)',
                        zIndex: 1000,
                        pointerEvents: 'auto' // Re-enable pointer events for this button
                    }}
                >
                    SAVE CONFIG
                </button>
            </div>
        </AbsoluteFill>
    );
};
