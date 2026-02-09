import { AbsoluteFill, Video, staticFile, Sequence, Audio } from "remotion";
import React from "react";
import { BioScanPopup } from "./BioScanPopup";
import { BioScanProps } from "./CrawlerSchema";

export const Crawler: React.FC<BioScanProps> = (props) => {
    return (
        <AbsoluteFill>
            <Video
                src={staticFile("assets/crawler.mp4")}
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                }}
            />
            <Sequence from={66} durationInFrames={219 - 66}>
                <BioScanPopup {...props} durationInFrames={219 - 66} />
                <Audio src={staticFile("assets/audio/Digital Typing Sound Effect.mp4")} volume={0.5} />
            </Sequence>

            {props.engagementRules && (
                <Sequence from={125} durationInFrames={219 - 125}>
                    {/* Note: User didn't specify duration for 2nd popup, using same as first for now or default? 
                    User said "Bio scan'de kullandığımız mantıkla birebir aynı". Bio scan duration is 153 frames (219-66). 
                    Let's assume it stays on screen similarly. */}
                    <BioScanPopup
                        {...props}
                        scanTitle={props.engagementRules.scanTitle || props.scanTitle}
                        scanLines={props.engagementRules.scanLines || props.scanLines}
                        positionX={props.engagementRules.positionX ?? props.positionX}
                        positionY={props.engagementRules.positionY ?? props.positionY}
                        typingSpeed={props.engagementRules.typingSpeed ?? props.typingSpeed}
                        width={props.engagementRules.width ?? props.width}
                        durationInFrames={219 - 125}
                    />
                </Sequence>
            )}
        </AbsoluteFill>
    );
};
