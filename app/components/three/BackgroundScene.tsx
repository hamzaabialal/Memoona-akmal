'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Particles() {
    const ref = useRef<THREE.Points>(null);
    const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

    const { positions, colors, sizes } = useMemo(() => {
        const count = 1400;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const palette = [
            new THREE.Color(0xff2d87),
            new THREE.Color(0xa855f7),
            new THREE.Color(0x22d3ee),
            new THREE.Color(0xffd66b),
            new THREE.Color(0xffe4f1),
        ];
        for (let i = 0; i < count; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
            const c = palette[Math.floor(Math.random() * palette.length)];
            colors[i * 3 + 0] = c.r;
            colors[i * 3 + 1] = c.g;
            colors[i * 3 + 2] = c.b;
            sizes[i] = Math.random() * 2 + 0.5;
        }
        return { positions, colors, sizes };
    }, []);

    const material = useMemo(() => {
        return new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            vertexShader: `
                attribute float size;
                attribute vec3 color;
                varying vec3 vColor;
                uniform float uTime;
                void main() {
                    vColor = color;
                    vec3 pos = position;
                    pos.y += sin(uTime * 0.3 + position.x * 0.5) * 0.2;
                    pos.x += cos(uTime * 0.3 + position.y * 0.5) * 0.2;
                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    gl_PointSize = size * (200.0 / -mvPosition.z);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                void main() {
                    float d = distance(gl_PointCoord, vec2(0.5));
                    if (d > 0.5) discard;
                    float alpha = smoothstep(0.5, 0.0, d);
                    gl_FragColor = vec4(vColor, alpha * 0.6);
                }
            `,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
    }, []);

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        material.uniforms.uTime.value = t;
        mouse.current.tx = state.pointer.x;
        mouse.current.ty = state.pointer.y;
        mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.05;
        mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.05;
        if (ref.current) {
            ref.current.rotation.y = t * 0.04 + mouse.current.x * 0.2;
            ref.current.rotation.x = mouse.current.y * 0.1;
        }
    });

    return (
        <points ref={ref} material={material}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-color" args={[colors, 3]} />
                <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
            </bufferGeometry>
        </points>
    );
}

export default function BackgroundScene() {
    return (
        <div className="fixed inset-0 -z-10 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                dpr={[1, 2]}
                gl={{ alpha: true, antialias: true }}
            >
                <Particles />
            </Canvas>
        </div>
    );
}
