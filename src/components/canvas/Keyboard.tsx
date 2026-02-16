"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Float, PerspectiveCamera, OrbitControls } from "@react-three/drei";

import * as THREE from "three";
import { technologies } from "@/constants";

const Key = ({ position, color, label }: { position: [number, number, number], color: string, label: string }) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHover] = useState(false);
    const [active, setActive] = useState(false);

    // Animate key press
    useFrame(() => {
        if (meshRef.current) {
            // Smoothly interpolate Y position
            const targetY = active ? position[1] - 0.2 : position[1];
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.2);

            // Hover effect color
            // (Material color handling could be more complex, but simple lerp for now if needed, 
            //  but standard hover is easier with state)
        }
    });

    return (
        <group position={[position[0], position[1], position[2]]}>
            <RoundedBox
                ref={meshRef}
                args={[0.8, 0.4, 0.8]} // width, height, depth
                radius={0.05}
                smoothness={4}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                onPointerDown={() => setActive(true)}
                onPointerUp={() => setActive(false)}
            >
                <meshStandardMaterial
                    color={hovered ? "#ffffff" : color}
                    roughness={0.3}
                    metalness={0.1}
                />
            </RoundedBox>

            {/* Text Label on top of the key */}
            <Text
                position={[0, 0.26, 0]} // Slightly above the key
                rotation={[-Math.PI / 2, 0, 0]} // Flat on top
                fontSize={0.15}
                color={hovered ? "black" : "white"}
                anchorX="center"
                anchorY="middle"
                maxWidth={0.7}
            >
                {label}
            </Text>
        </group>
    );
};

const KeyboardModel = () => {
    // Grid configuration
    const cols = 4;
    const spacing = 1.0;

    return (
        <group rotation={[Math.PI / 6, 0, 0]}> {/* Tilt the whole keyboard */}
            {/* Base Plate */}
            <RoundedBox args={[4.5, 0.2, 5.5]} position={[1.5, -0.4, 1.5]} radius={0.1} smoothness={4}>
                <meshStandardMaterial color="#1a1a1a" />
            </RoundedBox>

            {technologies.map((tech, index) => {
                const row = Math.floor(index / cols);
                const col = index % cols;

                return (
                    <Key
                        key={tech.name}
                        position={[col * spacing, 0, row * spacing]}
                        color={tech.color || "#ffffff"}
                        label={tech.name}
                    />
                );
            })}
        </group>
    );
};

const KeyboardCanvas = () => {
    return (
        <div className="w-full h-full absolute inset-0">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 5, 8]} fov={50} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={1} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <group position={[-1.5, 0, -1.5]}> {/* Center the keyboard roughly */}
                        <KeyboardModel />
                    </group>
                </Float>

                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
            </Canvas>
        </div>
    );
};

export default KeyboardCanvas;
