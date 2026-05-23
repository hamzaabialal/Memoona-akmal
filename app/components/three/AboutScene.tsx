'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function MainCrystal() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((s) => {
        if (!ref.current) return;
        const t = s.clock.elapsedTime;
        ref.current.rotation.x = t * 0.3;
        ref.current.rotation.y = t * 0.4;
    });
    return (
        <mesh ref={ref}>
            <octahedronGeometry args={[0.9, 0]} />
            <meshPhysicalMaterial
                color={0xffe4f1}
                metalness={0.3}
                roughness={0.1}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transmission={0.6}
                thickness={1}
                ior={1.4}
            />
        </mesh>
    );
}

function Wireframe() {
    const ref = useRef<THREE.Mesh>(null);
    useFrame((s) => {
        if (!ref.current) return;
        const t = s.clock.elapsedTime;
        ref.current.rotation.x = -t * 0.1;
        ref.current.rotation.y = t * 0.15;
    });
    return (
        <mesh ref={ref}>
            <octahedronGeometry args={[1.5, 1]} />
            <meshBasicMaterial color={0xff2d87} wireframe transparent opacity={0.3} />
        </mesh>
    );
}

function OrbitGems() {
    const group = useRef<THREE.Group>(null);
    useFrame((s) => {
        if (!group.current) return;
        group.current.rotation.y = s.clock.elapsedTime * 0.2;
    });
    const gems = [
        { color: 0xff2d87, geo: 'tetra' },
        { color: 0xa855f7, geo: 'icos' },
        { color: 0x22d3ee, geo: 'box' },
        { color: 0xffd66b, geo: 'octa' },
        { color: 0xff5da2, geo: 'tetra' },
        { color: 0xa855f7, geo: 'icos' },
        { color: 0x22d3ee, geo: 'box' },
        { color: 0xffd66b, geo: 'octa' },
    ];
    return (
        <group ref={group}>
            {gems.map((g, i) => {
                const angle = (i / gems.length) * Math.PI * 2;
                const r = 1.9 + (i % 2) * 0.3;
                const y = Math.sin(i * 1.3) * 0.5;
                return (
                    <Float key={i} speed={1 + (i % 3) * 0.3} floatIntensity={0.4} rotationIntensity={0.6}>
                        <mesh position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}>
                            {g.geo === 'tetra' && <tetrahedronGeometry args={[0.15]} />}
                            {g.geo === 'icos' && <icosahedronGeometry args={[0.15]} />}
                            {g.geo === 'box' && <boxGeometry args={[0.2, 0.2, 0.2]} />}
                            {g.geo === 'octa' && <octahedronGeometry args={[0.15]} />}
                            <meshStandardMaterial color={g.color} emissive={g.color} emissiveIntensity={0.3} metalness={0.5} roughness={0.2} />
                        </mesh>
                    </Float>
                );
            })}
        </group>
    );
}

export default function AboutScene() {
    return (
        <Canvas
            camera={{ position: [0, 0, 4], fov: 45 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
            style={{ position: 'absolute', inset: 0 }}
        >
            <ambientLight intensity={0.4} />
            <pointLight position={[2, 2, 2]} intensity={2} color={0xff2d87} />
            <pointLight position={[-2, -1, 1]} intensity={1.5} color={0x22d3ee} />
            <pointLight position={[0, 2, -2]} intensity={1} color={0xa855f7} />
            <MainCrystal />
            <Wireframe />
            <OrbitGems />
        </Canvas>
    );
}
