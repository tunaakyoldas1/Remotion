import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, random, Audio, staticFile } from 'remotion';
import '@fontsource/orbitron/700.css';
import '@fontsource/orbitron/900.css';
import '@fontsource/orbitron/900.css';
import { HologramProps } from './schema';
import { UniversalDebugPanel } from '../../components/Debug/UniversalDebugPanel';
import { AssetBank } from '../../constants/AssetBank';

const DEFAULT_SCRIPT = `*THE SIGNAL IS BACK.*

To the *Trailblazers* of the *First Chamber*

Silence isn't empty   
When you're building a foundation.
It’s necessary.

While the world waited, 
We focused on one thing:
Turning the vision into a functional reality.

We are ready to deploy the next phase of 
*Providence*.

*The Economy.*
*The Loop.*
*The Ownership.*

*The Omen* was never just a symbol.
It was a promise of what comes next.
And that promise is finally ready 

Everything starts here, in the *Chamber*,
Before it reaches the rest of the world.

You stood with us at the start.
You get the intel first.

*Prepare yourselves.*`;

const HologramTerminal: React.FC<HologramProps> = (props) => {
	// Destructure New Nested Schemas
	const {
		content = {}, // New wrapper for specifics
		assets = AssetBank,  // Asset Bank from props (Defaults to Global)
		debug = {},
		visual = {},
		audio = {},
		motion = {},
		typography = {},
		layers = {},
	} = props;

	// Unpack Content (Specifics)
	const {
		glitchMode = "Standard",
		glitchIntensity = 0.5,
		typingSpeed = 1.3,
		cameraShakeIntensity = 0,
		showRings = true,
		showGrid: enableLocalGrid = true,
		customColor = assets.colors.brand.primary,
		themePreset = "Cyber Cyan",
		titleText = DEFAULT_SCRIPT,
		fontSize = 37,
		textAlignment = "center"
	} = content;

	// Unpack Audio
	const { masterVolume = 1 } = audio;

	// Unpack Motion
	const { globalAnimationSpeed = 1, entranceType = "None" } = motion;

	// Unpack Typography
	const { primaryFont = assets.fonts.title, textHierarchyScale = 1.2 } = typography;

	// Unpack Visual/Cinematic
	const { filmGrainIntensity, globalVignette } = visual;

	// Unpack Layers
	const {
		showBackgroundLayer = true,
		showMiddlegroundLayer = true,
		showForegroundLayer = true,
		showUILayer = true,
		backgroundOpacity = 1,
	} = layers;
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Theme Logic
	const accentColor = useMemo(() => {
		switch (themePreset) {
			case "Warning Red": return assets.colors.palettes.warningRed;
			case "Matrix Green": return assets.colors.palettes.matrixGreen;
			case "Custom": return customColor;
			case "Cyber Cyan":
			default: return assets.colors.palettes.cyberCyan;
		}
	}, [themePreset, customColor, assets]);

	// Parse text
	const parsedText = useMemo(() => {
		// Split by *emphasis markers*
		const parts = titleText.split(/(\*.*?\*)/g);
		return parts.map((part, index) => ({
			text: part.replace(/\*/g, ''), // Remove markers for display
			isEmphasized: part.startsWith('*') && part.endsWith('*'),
			id: index,
		}));
	}, [titleText]);

	// Flatten text
	const allChars = useMemo(() => {
		return parsedText.flatMap(part =>
			part.text.split('').map(char => ({
				char,
				isEmphasized: part.isEmphasized
			}))
		);
	}, [parsedText]);

	// Speed: Controlled by prop
	const charsToShowCount = Math.floor(frame / typingSpeed);
	const visibleCount = Math.min(charsToShowCount, allChars.length);

	const isTyping = visibleCount < allChars.length;

	// Audio Sync Logic
	const currentCharIndex = Math.max(0, visibleCount - 1);
	const currentChar = allChars[currentCharIndex]?.char || '';
	const isSilentChar = currentChar === ' ' || currentChar === '\n';
	const shouldPlayAudio = isTyping && !isSilentChar && frame > 0;

	// Cursor blink
	const cursorVisible = Math.floor(frame / (fps / 2)) % 2 === 0;

	// TV Static Logic
	const staticChance = random(frame + 123);
	// Intensity prop scales the probability and opacity
	const showStatic = glitchIntensity > 0 && staticChance > (0.99 - (glitchIntensity * 0.05));
	const staticOpacity = 0.3 + (glitchIntensity * 0.4); // 0.3 to 0.7



	// Calculate Entrance Animation
	const entranceFrame = frame;
	let entranceStyle: React.CSSProperties = {};
	if (entranceFrame < 30) {
		if (entranceType === "Fade") {
			entranceStyle = { opacity: entranceFrame / 30 };
		} else if (entranceType === "Zoom In") {
			const scale = 0.5 + (entranceFrame / 30) * 0.5;
			entranceStyle = { transform: `scale(${scale})` };
		} else if (entranceType === "Slide Up") {
			const y = 100 - (entranceFrame / 30) * 100;
			entranceStyle = { transform: `translateY(${y}px)` };
		}
	}

	// Apply Global Animation Speed (Scaling time)
	const timeScaledFrame = frame * globalAnimationSpeed;

	const hoverY = Math.sin(timeScaledFrame / 60) * 15; // Scaled speed
	const rotation1 = timeScaledFrame * 0.5;
	const rotation2 = timeScaledFrame * -0.3;

	// Camera Shake Logic
	const shakeX = (random(frame * 123) - 0.5) * cameraShakeIntensity;
	const shakeY = (random(frame * 456) - 0.5) * cameraShakeIntensity;

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#02050a',
				color: accentColor,
				fontFamily: `${primaryFont}, sans-serif`,
				perspective: '1200px',
				overflow: 'hidden',
				...entranceStyle
			}}
		>
			{/* Audio Track */}
			{shouldPlayAudio && (
				<Audio
					src={staticFile(assets.media?.audio?.typing ?? AssetBank.media.audio.typing)}
					volume={0.4 * masterVolume}
				/>
			)}

			{/* Background Layer (BG) */}
			{showBackgroundLayer && enableLocalGrid && (
				<AbsoluteFill
					style={{
						background: `
                            linear-gradient(transparent 95%, ${accentColor}1A 95%),
                            linear-gradient(90deg, transparent 95%, ${accentColor}1A 95%)
            `,
						backgroundSize: '40px 40px',
						transform: `perspective(500px) rotateX(60deg) translateY(${timeScaledFrame % 40}px) scale(2)`,
						opacity: 0.3 * backgroundOpacity,
						zIndex: 0,
					}}
				/>
			)}

			{/* Colorful TV Static (FG) - Glitch Effect */}
			{showForegroundLayer && showStatic && (
				<AbsoluteFill
					style={{
						zIndex: 999,
						mixBlendMode: 'overlay',
						background: `repeating-linear-gradient(
			${random(frame) * 360}deg,
			#ff0000 0px,
							#00ff00 10px,
							#0000ff 20px,
			#ffff00 30px,
			#ff00ff 40px,
							#00ffff 50px,
			#ffffff 60px,
							#000000 70px
		)`,
						backgroundSize: '100% 100%',
						opacity: staticOpacity,
						filter: glitchMode === "VHS" ? 'blur(1px)' : 'contrast(150%) brightness(150%)',
					}}
				/>
			)}

			{/* Film Grain (Cinematic) */}
			{filmGrainIntensity > 0 && (
				<AbsoluteFill
					style={{
						zIndex: 998,
						opacity: filmGrainIntensity * 0.5,
						pointerEvents: 'none',
						mixBlendMode: 'overlay',
						filter: 'contrast(150%)',
						background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")`,
					}}
				/>
			)}

			{/* Main Container (Middleground) */}
			{showMiddlegroundLayer && (
				<div
					style={{
						position: 'absolute',
						top: '50%',
						left: '50%',
						width: '90%',
						height: '90%',
						// Note: We combine hover, shake, AND entrance transform if simple
						transform: `translate(-50%, -50%) translateY(${hoverY}px) translate(${shakeX}px, ${shakeY}px)`,

						transformStyle: 'preserve-3d',
						zIndex: 10,
					}}
				>
					{/* Rings (FG/MG Deco) */}
					{showForegroundLayer && showRings && (
						<>
							<div style={{
								position: 'absolute', inset: -50,
								border: `2px dashed ${accentColor}33`, // 20% opacity approx
								borderRadius: '20px',
								transform: `rotate(${rotation1}deg)`,
								boxShadow: `0 0 20px ${accentColor}1A`,
								zIndex: -1,
							}} />

							<div style={{
								position: 'absolute', inset: -30,
								border: `1px solid ${accentColor}1A`,
								borderLeft: 'none', borderRight: 'none',
								borderRadius: '10px',
								transform: `rotate(${rotation2}deg) scale(1.05)`,
								zIndex: -1,
							}} />
						</>
					)}

					{/* Terminal Box */}
					<div
						style={{
							position: 'relative',
							width: '100%',
							height: '100%',
							border: `2px solid ${accentColor}80`,
							background: 'rgba(5, 10, 20, 0.85)',
							padding: '50px',
							boxShadow: `0 0 50px ${accentColor}26, inset 0 0 20px ${accentColor}0D`,
							overflow: 'hidden',
							display: 'flex',            // Enable Flexbox
							alignItems: 'center',       // Center Vertically
							justifyContent: 'center',   // Center Horizontally
						}}
					>
						{/* Text Content */}
						<p style={{
							whiteSpace: 'pre-wrap',
							fontSize: `${fontSize}px`,
							lineHeight: '1.1',  // Comfortable but tight
							fontWeight: 700,
							textAlign: textAlignment as any,
							width: '100%',
							fontFamily: primaryFont, // Use Typography Schema
						}}>
							{allChars.map((item, i) => {
								if (i >= visibleCount) return null;

								// Handle Newlines Explicitly
								if (item.char === '\n') {
									return <br key={i} />;
								}

								return (
									<span
										key={i}
										style={{
											display: 'inline-block',
											fontWeight: item.isEmphasized ? 900 : 700,
											// Secondary font for emphasis? or scale?
											fontSize: item.isEmphasized ? `${fontSize * textHierarchyScale}px` : 'inherit',
											color: item.isEmphasized ? '#ffffff' : 'inherit',
											textShadow: item.isEmphasized
												? `0 0 15px rgba(255, 255, 255, 0.8), 0 0 30px ${accentColor}99`
												: 'inherit',
											width: item.char === ' ' ? '0.3em' : 'auto',
										}}
									>
										{item.char}
									</span>
								);
							})}
							<span style={{
								display: 'inline-block',
								opacity: cursorVisible ? 1 : 0,
								marginLeft: '5px',
								boxShadow: `0 0 10px ${accentColor}`,
								background: accentColor,
								color: '#050a14',
								transform: 'translateY(0)',
							}}>_</span>
						</p>


						<div style={{
							position: 'absolute', inset: 0,
							background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
							backgroundSize: '100% 2px, 3px 100%',
							pointerEvents: 'none',
							opacity: 0.6
						}} />
					</div>
				</div>
			)}

			{/* Global Vignette */}
			{globalVignette && (
				<AbsoluteFill
					style={{
						background: 'radial-gradient(circle, transparent 55%, black 140%)',
						pointerEvents: 'none',
						boxShadow: 'inset 0 0 100px rgba(0,0,0,0.9)',
					}}
				/>)}

			{/* Universal Admin Dashboard (UI Layer) */}
			{showUILayer && (
				<UniversalDebugPanel
					{...debug}
					// Explicit overrides if needed, but spreading debug object is cleaner now
					globalColorGrade={debug.globalColorGrade}
				/>
			)}
		</AbsoluteFill>
	);
};

export default HologramTerminal;
