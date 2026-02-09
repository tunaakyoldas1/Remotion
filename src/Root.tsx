import "./index.css";
import { Composition } from "remotion";
import { MainSequence } from "./compositions/MainSequence/MainSequence";
import { GothicCarriage } from "./compositions/Gothic/GothicCarriage";
import { GothicDialogue } from "./compositions/Gothic/GothicDialogue";
import { Crawler } from "./compositions/Crawler/Crawler";
import { BioScanSchema } from "./compositions/Crawler/CrawlerSchema";
import { GothicDialogueSchema } from "./compositions/Gothic/GothicSchema";

import HologramTerminal from "./compositions/Hologram/HologramTerminal";
import { HologramSchema } from "./compositions/Hologram/schema";
import ProtocolTerminal from "./compositions/ProtocolSurvival/ProtocolTerminal";
import { ProtocolTerminalDebug } from "./compositions/ProtocolSurvival/ProtocolTerminalDebug";
import { ProtocolSurvivalSchema } from "./compositions/ProtocolSurvival/schema";
import { AssetBank } from "./constants/AssetBank";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainSequence"
        component={MainSequence}
        durationInFrames={1500}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HologramTerminal"
        component={HologramTerminal}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
        schema={HologramSchema}
        defaultProps={{
          // --- Asset Bank (Global) ---
          assets: AssetBank,

          // --- Modules (Grouped) ---

          content: {
            titleText: "*THE SIGNAL IS BACK.*",
            themePreset: "Cyber Cyan",
            customColor: AssetBank.colors.brand.primary,
            fontSize: 37,
            typingSpeed: 1.3,
            glitchIntensity: 0.5,
            showGrid: true, // Scene grid
            showRings: true,
            cameraShakeIntensity: 0,
            textAlignment: "center",
            glitchMode: "Standard",
          },

          // --- Modules (Grouped) ---

          debug: {
            showDebugPanel: true,
            showSafeZones: false,
            showGrid: true, // Layout Grid
            showPerfStats: true,
            globalScale: 1,
            showMobileGuides: false,
            showCrosshair: false,
            globalColorGrade: "None",
          },

          brand: {
            logoVisible: true,
            brandColor: AssetBank.colors.brand.primary,
            watermarkText: "CONFIDENTIAL",
          },

          audio: {
            masterVolume: 1,
            musicDucking: true,
          },

          visual: {
            globalVignette: true,
            filmGrainIntensity: 0.2,
            letterbox: false,
          },

          motion: {
            globalAnimationSpeed: 1,
            entranceType: "None",
            easingPreset: "Linear",
          },

          typography: {
            primaryFont: AssetBank.fonts.title,
            secondaryFont: AssetBank.fonts.body,
            textHierarchyScale: 1.2,
          },

          layers: {
            showBackgroundLayer: true,
            showMiddlegroundLayer: true,
            showForegroundLayer: true,
            showUILayer: true,
            backgroundOpacity: 1,
          },
        }}
      />
      <Composition
        id="HologramTerminalVertical"
        component={HologramTerminal}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        schema={HologramSchema}
        defaultProps={{
          assets: {
            colors: {
              brand: {
                primary: "#00f3ff",
                secondary: "#7000ff",
                accent: "#ff003c",
              },
              ui: {
                background: "#02050a",
                surface: "rgba(5, 10, 20, 0.85)",
                border: "rgba(27, 39, 39, 0.50)",
                text: "#832525",
              },
              palettes: {
                cyberCyan: "#00f3ff",
                warningRed: "#ff2a2a",
                matrixGreen: "#2aff5d",
              },
            },
            fonts: { title: "Orbitron", body: "Orbitron", mono: "Roboto Mono" },
            media: {
              audio: { typing: "assets/audio/Digital Typing Sound Effect.mp4" },
              images: {},
            },
            text: {
              copyright: "© 2026 PROVIDENCE SYSTEM",
              confidential: "CONFIDENTIAL // TOP SECRET",
            },
          },
          content: {
            titleText: "*THE SIGNAL IS BACK.*\n\nTo the *Trailblazers*",
            themePreset: "Cyber Cyan" as const,
            customColor: "#00f3ff",
            fontSize: 45,
            typingSpeed: 4.2,
            glitchIntensity: 1,
            showGrid: true,
            showRings: true,
            cameraShakeIntensity: 10,
            textAlignment: "center" as const,
            glitchMode: "Weak Signal" as const,
          },
          debug: {
            showDebugPanel: true,
            showSafeZones: false,
            showGrid: true,
            showPerfStats: true,
            globalScale: 1.5,
            showMobileGuides: true,
            showCrosshair: true,
            globalColorGrade: "Warm" as const,
          },
          brand: {
            logoVisible: true,
            brandColor: "#00f3ff",
            watermarkText: "CONFIDENTIAL",
          },
          audio: { masterVolume: 1, musicDucking: true },
          visual: {
            globalVignette: true,
            filmGrainIntensity: 1,
            letterbox: false,
          },
          motion: {
            globalAnimationSpeed: 1,
            entranceType: "Zoom In" as const,
            easingPreset: "Elastic" as const,
          },
          typography: {
            primaryFont: "Orbitron" as const,
            secondaryFont: "Orbitron" as const,
            textHierarchyScale: 1.2,
          },
          layers: {
            showBackgroundLayer: true,
            showMiddlegroundLayer: true,
            showForegroundLayer: true,
            showUILayer: true,
            backgroundOpacity: 0,
          },
        }}
      />
      <Composition
        id="GothicCarriage"
        component={GothicCarriage}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GothicDialogue"
        component={GothicDialogue}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        schema={GothicDialogueSchema}
        defaultProps={{
          leftPortraitVisible: true,
          leftPortraitActive: true,
          leftPortraitX: 40,
          leftPortraitY: -30,
          leftPortraitScale: 0.24,
          leftPortraitRotation: 0,
          leftPortraitZIndex: 5,
          rightPortraitVisible: false,
          rightPortraitActive: false,
          rightPortraitX: 0,
          rightPortraitY: 0,
          rightPortraitScale: 1,
          rightPortraitRotation: 0,
          rightPortraitZIndex: 5,
          dialogueText: "",
          characterName: "",
          dialogueVisible: true,
          typingSpeed: 0.1,
          typingDelay: 0,
          dialogueBoxX: 57.873,
          dialogueBoxY: 83,
          dialogueBoxScale: 1,
          dialogueBoxWidth: 15,
          dialogueBoxHeight: 7,
          layoutX: -30,
          layoutY: -0.233,
          layoutScale: 0.902,
          breathingIntensity: 0.5,
          entranceDelay: 5,
          mysticEffectIntensity: 1,
          dialogueFontSize: 42,
          dialogueFontFamily: '"Crimson Text", serif',
          dialogueTextOffsetX: 0,
          dialogueTextOffsetY: 0,
          script: [
            {
              startFrame: 35,
              dialogueText: "Pa...",
              characterName: "",
              leftPortraitVisible: true,
              leftPortraitActive: true,
              rightPortraitActive: false,
              leftCharacterSrc: "assets/gothic_carriage/download (1).png",
              mysticEffectIntensity: 0,
              endFrame: 99,
            },
            {
              startFrame: 100,
              endFrame: 139,
              dialogueText: "Silence, boy.",
              characterName: "",
              leftCharacterSrc:
                "assets/gothic_carriage/bananator-1770406168688.png",
              leftPortraitVisible: true,
              leftPortraitActive: true,
              rightPortraitActive: false,
              mysticEffectIntensity: 2,
              dialogueBoxWidth: 19,
              dialogueBoxX: 60,
            },
            {
              startFrame: 180,
              dialogueText: "its dark",
              mysticEffectIntensity: 0.5,
              leftCharacterSrc: "assets/gothic_carriage/download (1).png",
              endFrame: 200,
            },
            {
              startFrame: 0,
              endFrame: 0,
              dialogueText: "",
              characterName: "",
              leftCharacterSrc: "",
              rightCharacterSrc: "",
              leftPortraitActive: false,
              rightPortraitActive: false,
              mysticEffectIntensity: 0,
              dialogueBoxX: 0,
              dialogueBoxY: 0,
              dialogueBoxWidth: 0,
              dialogueBoxHeight: 0,
              dialogueBoxScale: 0,
              dialogueFontSize: 0,
            },
          ],
        }}
      />
      <Composition
        id="ProtocolSurvival"
        component={ProtocolTerminal}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
        schema={ProtocolSurvivalSchema}
        defaultProps={{
          content: {
            alertText: "THREAT LEVEL: CRITICAL",
            protocolText: "Protocol One: Survival.",
            alertColor: "#ff0000",
            protocolColor: "#ffffff",
            flashSpeed: 25,
            dataFlowSpeed: 2,
            hologramSize: 20,
            hologramY: -3,
            hologramX: 4.59,
            hologramRotationSpeed: 0.017,
            threatText: "THREAT DETECTED... ",
            crawlerText: "CRAWLER",
            crawlerSubText: "",
            popupX: 50,
            popupY: 12,
            popupScale: 0.6,
            typingDuration: 52,
            vignetteIntensity: 1,
            vignetteRadius: 100,
            scanlineIntensity: 1,
            noiseIntensity: 1,
            chromaticAberrationIntensity: 1,
            canvasWidth: "100vw",
            canvasHeight: "100vh",
            cameraPositionX: 20,
            cameraPositionY: 20,
            cameraPositionZ: 5,
            cameraFov: 50,
          },
          assets: {
            colors: {
              brand: {
                primary: "#00f3ff",
                secondary: "#7000ff",
                accent: "#ff003c",
              },
              ui: {
                background: "#02050a",
                surface: "rgba(5, 10, 20, 0.85)",
                border: "rgba(0, 243, 255, 0.5)",
                text: "#ffffff",
              },
              palettes: {
                cyberCyan: "#00f3ff",
                warningRed: "#ff2a2a",
                matrixGreen: "#2aff5d",
              },
            },
            fonts: { title: "Orbitron", body: "Orbitron", mono: "Roboto Mono" },
            media: {
              audio: { typing: "assets/audio/Digital Typing Sound Effect.mp4" },
            },
            text: {
              copyright: "© 2026 PROVIDENCE SYSTEM",
              confidential: "CONFIDENTIAL // TOP SECRET",
            },
          },
          debug: {
            showDebugPanel: true,
            showGrid: false,
            showSafeZones: false,
            showPerfStats: false,
            globalScale: 1,
            showMobileGuides: false,
            showCrosshair: false,
            globalColorGrade: "None" as const,
          },
          visual: {
            globalVignette: true,
            filmGrainIntensity: 0.3,
            letterbox: false,
          },
          audio: { masterVolume: 1, musicDucking: true },
          brand: {
            logoVisible: false,
            brandColor: "#ff0000",
            watermarkText: "TOP SECRET",
          },
          motion: {
            globalAnimationSpeed: 1,
            entranceType: "None" as const,
            easingPreset: "Linear" as const,
          },
          typography: {
            primaryFont: "Orbitron" as const,
            secondaryFont: "Roboto Mono" as const,
            textHierarchyScale: 1,
          },
          layers: {
            showBackgroundLayer: true,
            showMiddlegroundLayer: true,
            showForegroundLayer: true,
            showUILayer: true,
            backgroundOpacity: 0,
          },
        }}
      />
      <Composition
        id="Crawler"
        component={Crawler}
        durationInFrames={600} // 20 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
        schema={BioScanSchema}
        defaultProps={{
          scanTitle: {
            text: "// ENTITY BIO-SCAN//",
            color: "#ff003c",
            font: "Orbitron" as const,
            typingSpeed: 1.1,
          },
          scanLines: [
            { text: "" },
            { text: "> TYPE: EVASIVE" },
            { text: "> RISK: RESOURCE DEPLETION" },
            { text: "> SIGNATURE: HIGH ENERGY READING ", color: "#ff0000" },
            { text: "> PROTOCOL: INTERCEPT & RECOVER" },
            { text: "" },
            {
              text: ">> WARNING: TARGET DISRUPTS DRONE OPERATIONS.",
              color: "#ffaaaa",
              font: "Orbitron" as const,
            },
            {
              text: ">> STATUS:  CARRYING HIGH-VALUE ASSETS.",
              color: "#ffaaaa",
              font: "Orbitron" as const,
            },
          ],
          primaryColor: "#ff3333",
          alertColor: "#ffaaaa",
          backgroundColor: "rgba(20, 5, 5, 0.8)",
          typingSpeed: 1.662,
          positionX: 68.31,
          positionY: 36.25,
          boxScale: 0.8,
          width: 719,
          fontSize: 21,
          engagementRules: {
            scanTitle: {
              text: "// RULES OF ENGAGEMENT //",
              color: "#ff003c",
              font: "Orbitron" as const,
            },
            scanLines: [
              { text: "" },
              { text: "> MANDATE: AUTHORIZED TO DISABLE" },
              { text: "> TACTIC: IMMOBILIZE & FLANK" },
              { text: "> PRIORITY: HIGH-YIELD EXTRACTION" },
              { text: "" },
              { text: "" },
              {
                text: ">> DIRECTIVE:  NEUTRALIZE THE TARGET.",
                color: "#ffaaaa",
                font: "Orbitron" as const,
              },
              {
                text: ">> GOAL: RECLAIM STOLEN ASSETS.",
                color: "#ffaaaa",
                font: "Orbitron" as const,
              },
            ],
            positionX: 4,
            positionY: 33,
            typingSpeed: 2.7,
            width: 500,
          },
        }}
      />
    </>
  );
};
