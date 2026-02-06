import React, { useRef, useMemo, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import { staticFile } from 'remotion';

useGLTF.preload(staticFile('/assets/images/fantasy creature 3d model.glb'));

// Custom Shader for Depth Wave Effect
const HologramMaterial = new THREE.ShaderMaterial({
    uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color('#00f3ff') },
    },
    vertexShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float time;
    uniform vec3 color;
    varying vec2 vUv;
    varying vec3 vPosition;
    
    void main() {
        // Simple Scanline Logic
        float scanline = sin(vPosition.y * 10.0 - time * 3.0);
        float opacity = 0.1 + smoothstep(0.95, 1.0, scanline) * 0.8; // Base opacity 0.1, scanline boost
        
        // Add some noise/interference feels
        float interference = sin(vPosition.y * 50.0 + time * 10.0) * 0.05;

        gl_FragColor = vec4(color, opacity + interference);
    }
  `,
    transparent: true,
    wireframe: true,
});

const RotatingModel = React.memo(({ color, scale = 2, posY = 0, posX = 0, rotationSpeed = 0.01 }: { color: string; scale?: number; posY?: number; posX?: number; rotationSpeed?: number }) => {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF(staticFile('/assets/images/fantasy creature 3d model.glb'));

    // 1. Clone material ONCE - empty deps!
    const material = useMemo(() => {
        return HologramMaterial.clone();
    }, []);

    // 2. Clone scene ONCE
    // Clone scene to avoid mutating global cache
    const clone = useMemo(() => scene.clone(), [scene]);

    // 3. Apply material to clone ONCE
    useMemo(() => {
        clone.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                (child as THREE.Mesh).material = material;
            }
        });
    }, [clone, material]);

    // 4. Update Color via Effect (Cheap)
    React.useEffect(() => {
        material.uniforms.color.value.set(color);
    }, [color, material]);

    useFrame(({ clock }) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += rotationSpeed;
        }
        if (material) {
            material.uniforms.time.value = clock.getElapsedTime();
        }
    });

    return (
        <group ref={groupRef} position={[posX, posY, 0]}>
            <Center top>
                <primitive object={clone} scale={scale} />
            </Center>
        </group>
    );
});

export const HologramWorld: React.FC<{
    baseColor: string;
    width: number;
    height: number;
    scale?: number;
    posY?: number;
    posX?: number;
    rotationSpeed?: number;
}> = ({ baseColor, width, height, scale = 2, posY = 0, posX = 0, rotationSpeed = 0.01 }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at center, #001a33 0%, #000000 80%)',
            position: 'absolute',
            top: 0,
            left: 0
        }}>
            <ThreeCanvas
                width={width}
                height={height}
                style={{
                    backgroundColor: 'transparent',
                }}
                camera={{
                    position: [0, 0, 5],
                    fov: 50
                }}
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={1} />
                    <pointLight position={[10, 10, 10]} />
                    <RotatingModel color={baseColor} scale={scale} posY={posY} posX={posX} rotationSpeed={rotationSpeed} />
                </Suspense>
            </ThreeCanvas>
        </div >
    );
};
