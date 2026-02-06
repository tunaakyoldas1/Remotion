import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, random, interpolate } from "remotion";
import React, { useRef, useMemo, Suspense } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useLoader, useFrame } from "@react-three/fiber";
import { TextureLoader, RepeatWrapping, Object3D } from "three";
import { PerspectiveCamera } from "@react-three/drei";

// --- 3D Components ---

const Environment: React.FC = () => {
    const frame = useCurrentFrame();
    const groundTexture = useLoader(TextureLoader, staticFile("assets/gothic_carriage/background.png"));

    // Configure texture for looping
    groundTexture.wrapS = RepeatWrapping;
    groundTexture.wrapT = RepeatWrapping;

    // Animate texture offset to simulate movement
    useFrame(() => {
        groundTexture.offset.y = -(frame * 0.02) % 1;
    });

    return (
        <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -10]}>
            {/* Infinite Road Plane */}
            <mesh position={[0, 0, 0]}>
                <planeGeometry args={[20, 100]} />
                <meshStandardMaterial
                    map={groundTexture}
                    color="#444"
                    roughness={0.8}
                />
            </mesh>
        </group>
    );
};

const Carriage3D: React.FC = () => {
    const frame = useCurrentFrame();
    const texture = useLoader(TextureLoader, staticFile("assets/gothic_carriage/carriage.png"));
    const meshRef = useRef<any>(null);

    useFrame(() => {
        if (!meshRef.current) return;

        // Physics-based lurching and rocking
        const baseBob = Math.sin(frame * 0.3) * 0.1;
        const vibration = Math.sin(frame * 2.5) * 0.02 + Math.cos(frame * 4) * 0.01;

        // Complex Rotation
        const rock = Math.sin(frame * 0.15) * 0.05;
        const pitch = Math.sin(frame * 0.2) * 0.02;

        meshRef.current.position.y = -0.5 + baseBob + vibration;
        meshRef.current.rotation.z = rock;
        meshRef.current.rotation.x = pitch;
    });

    return (
        <mesh ref={meshRef} position={[0, -0.5, 0]}>
            {/* 2.5D Billboard */}
            <planeGeometry args={[5, 5]} />
            <meshStandardMaterial
                map={texture}
                transparent
                alphaTest={0.5}
                roughness={1}
            />
        </mesh>
    );
};

// Optimized Rain using InstancedMesh (1 Draw Call instead of 1000+)
const OptimizedRain: React.FC = () => {
    const count = 1500;
    const meshRef = useRef<any>();
    const dummy = useMemo(() => new Object3D(), []);

    // Initial random positions
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 30;
            const y = (Math.random() - 0.5) * 20 + 5;
            const z = (Math.random() - 0.5) * 20 - 5;
            const speed = 0.3 + Math.random() * 0.5;
            temp.push({ x, y, z, speed });
        }
        return temp;
    }, []);

    useFrame(() => {
        if (!meshRef.current) return;

        particles.forEach((particle, i) => {
            // Update Y position to make it fall
            particle.y -= particle.speed;

            // Loop rain back to top
            if (particle.y < -5) {
                particle.y = 15;
            }

            dummy.position.set(particle.x, particle.y, particle.z);
            dummy.rotation.set(0, 0, -0.1); // Angle the rain slightly
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <boxGeometry args={[0.02, 0.6, 0.02]} />
            <meshBasicMaterial color="#8899aa" transparent opacity={0.4} />
        </instancedMesh>
    );
};

// Passing Street Lamps - True 3D Procedural Asset
const StreetLamps: React.FC = () => {
    const frame = useCurrentFrame();

    // Create pairs of lamps
    const lamps = useMemo(() => {
        return [-1, 0, 1].map(i => ({ offset: i * 20 })); // Spaced 20 units apart
    }, []);

    // Reusable Lamp Mesh
    const LampModel = () => (
        <group>
            {/* Pole */}
            <mesh position={[0, 2, 0]}>
                <cylinderGeometry args={[0.08, 0.12, 4, 8]} />
                <meshStandardMaterial color="#1a1a1a" roughness={0.5} />
            </mesh>
            {/* Crossbar/Ornate decoration (Simple extruded look) */}
            <mesh position={[0, 3.5, 0]}>
                <cylinderGeometry args={[0.15, 0.12, 0.2, 8]} />
                <meshStandardMaterial color="#111" />
            </mesh>

            {/* Lantern Head Group */}
            <group position={[0, 4.2, 0]}>
                {/* Glass Case */}
                <mesh>
                    <boxGeometry args={[0.4, 0.6, 0.4]} />
                    <meshStandardMaterial
                        color="#ffaa00"
                        emissive="#ffaa00"
                        emissiveIntensity={0.8}
                        transparent
                        opacity={0.9}
                    />
                </mesh>
                {/* Iron Frame (Top Cap) */}
                <mesh position={[0, 0.4, 0]}>
                    <coneGeometry args={[0.3, 0.3, 4]} />
                    <meshStandardMaterial color="#111" />
                </mesh>
                {/* Iron Frame (Bottom Base) */}
                <mesh position={[0, -0.35, 0]}>
                    <boxGeometry args={[0.45, 0.1, 0.45]} />
                    <meshStandardMaterial color="#111" />
                </mesh>

                {/* 3D Light Source attached to the lamp instance */}
                <pointLight intensity={1.5} distance={8} color="orange" decay={2} />
            </group>
        </group>
    );

    return (
        <group>
            {lamps.map((lamp, i) => {
                // Calculate position based on frame to simulate movement
                const zPos = ((frame * 0.2 + lamp.offset) % 60) - 40;

                return (
                    <group key={i} position={[0, -1, zPos]}> {/* Lowered base Y to sit on ground */}
                        <group position={[-5, 0, 0]}> {/* Left Lamp */}
                            <LampModel />
                        </group>
                        <group position={[5, 0, 0]}> {/* Right Lamp */}
                            <LampModel />
                        </group>
                    </group>
                );
            })}
        </group>
    );
};

const Scene: React.FC = () => {
    const frame = useCurrentFrame();

    // Deterministic Lighting Logic
    // 2s (frame 65), 6s (frame 180), 9s (frame 270)
    // Flash lasts ~5 frames
    const isLightning =
        (frame >= 65 && frame < 70) ||
        (frame >= 180 && frame < 185) ||
        (frame >= 270 && frame < 275);

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

            {/* Atmospheric Fog - Visible Mist */}
            <fog attach="fog" args={['#101418', 6, 35]} />

            {/* Lights - Brighter Ambience */}
            <ambientLight intensity={0.5} color="#2a3b4c" />

            {/* Lantern Lights */}
            <pointLight position={[-1.5, 0, 1]} intensity={2} distance={5} color="#ffaa00" decay={2} />
            <pointLight position={[1.5, 0, 1]} intensity={2} distance={5} color="#ffaa00" decay={2} />

            {/* Lightning Flash */}
            {isLightning && (
                <directionalLight position={[5, 10, 2]} intensity={15} color="#ffffff" />
            )}

            <Suspense fallback={null}>
                <Environment />
                <StreetLamps />
                <Carriage3D />
                <OptimizedRain />
            </Suspense>
        </>
    );
};

export const GothicCarriage: React.FC = () => {
    const frame = useCurrentFrame();

    // Audio Trigger Logic
    // Exact frames for the 'crack' sound
    const playThunderCrack =
        frame === 65 ||
        frame === 180 ||
        frame === 270;

    return (
        <AbsoluteFill style={{ backgroundColor: '#050505' }}>
            <ThreeCanvas width={1920} height={1080}>
                <Scene />
            </ThreeCanvas>

            {/* VFX Overlay (Vignette) */}
            <AbsoluteFill style={{
                background: 'radial-gradient(circle, transparent 40%, black 140%)',
                pointerEvents: 'none'
            }} />

            {/* Audio Layers */}
            <Audio src={staticFile("assets/audio/horses-galloping-sound-effect-359257.mp3")} loop volume={0.5} />
            <Audio src={staticFile("assets/audio/wind.mp3")} loop volume={0.3} />
            {/* Continuous background thunder/rumble */}
            <Audio src={staticFile("assets/audio/thunder-sound-375727.mp3")} loop volume={0.7} />

            {/* Specific Lightning Strike Sounds */}
            {playThunderCrack && (
                <Audio src={staticFile("assets/audio/lightning-strike-386161.mp3")} volume={0.8} />
            )}
        </AbsoluteFill>
    );
};
