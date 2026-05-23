'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Aurora() {
    const ref = useRef<THREE.Mesh>(null);
    const material = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            transparent: true,
            side: THREE.DoubleSide,
            vertexShader: `
                uniform float uTime;
                varying vec2 vUv;
                varying float vWave;
                void main() {
                    vUv = uv;
                    vec3 pos = position;
                    float wave = sin(pos.x * 0.5 + uTime) * 0.4
                               + cos(pos.y * 0.5 + uTime * 0.7) * 0.3
                               + sin(pos.x * 0.3 + pos.y * 0.3 + uTime * 0.5) * 0.5;
                    pos.z += wave;
                    vWave = wave;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                varying vec2 vUv;
                varying float vWave;
                void main() {
                    vec3 pink = vec3(1.0, 0.176, 0.529);
                    vec3 violet = vec3(0.659, 0.333, 0.969);
                    vec3 cyan = vec3(0.133, 0.827, 0.933);
                    float t = (vWave + 1.0) * 0.5;
                    vec3 color = mix(pink, violet, t);
                    color = mix(color, cyan, smoothstep(0.4, 0.9, t));
                    float alpha = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
                    alpha *= 0.28;
                    gl_FragColor = vec4(color, alpha);
                }
            `,
        });
    }, []);

    useFrame((s) => {
        material.uniforms.uTime.value = s.clock.elapsedTime;
    });

    return (
        <mesh ref={ref} rotation={[-Math.PI / 3, 0, 0]} position={[0, -2, 0]} material={material}>
            <planeGeometry args={[20, 12, 64, 64]} />
        </mesh>
    );
}

function RisingParticles() {
    const ref = useRef<THREE.Points>(null);
    const positions = useMemo(() => {
        const arr = new Float32Array(400 * 3);
        for (let i = 0; i < 400; i++) {
            arr[i * 3 + 0] = (Math.random() - 0.5) * 20;
            arr[i * 3 + 1] = Math.random() * 6 - 1;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
        }
        return arr;
    }, []);

    useFrame(() => {
        if (!ref.current) return;
        const geo = ref.current.geometry as THREE.BufferGeometry;
        const arr = geo.attributes.position.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
            arr[i + 1] += 0.008;
            if (arr[i + 1] > 5) arr[i + 1] = -1;
        }
        geo.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial color={0xffe4f1} size={0.04} transparent opacity={0.7} blending={THREE.AdditiveBlending} />
        </points>
    );
}

export default function ContactScene() {
    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 60 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
            style={{ position: 'absolute', inset: 0 }}
        >
            <Aurora />
            <RisingParticles />
        </Canvas>
    );
}
