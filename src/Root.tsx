import "./index.css";
import { Composition } from "remotion";
import { MainSequence } from "./compositions/MainSequence/MainSequence";
import { GothicCarriage } from "./compositions/Gothic/GothicCarriage";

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
            hologramSize: 4.32,
            hologramY: -1.43,
            hologramX: 0.03,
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
        id="ProtocolTerminalDebug"
        component={ProtocolTerminalDebug}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
