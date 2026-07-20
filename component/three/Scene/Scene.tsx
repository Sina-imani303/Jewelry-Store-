"use client";

import { Environment } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import Ring from "../Ring/Ring";

type Props = {
  progress: React.MutableRefObject<number>;
};

export default function Scene({ progress }: Props) {
  const group = useRef<THREE.Group>(null);
  const smoothed = useRef(0);

  useFrame(({ camera, clock }, delta) => {
    if (!group.current) return;

    smoothed.current = THREE.MathUtils.damp(
      smoothed.current,
      progress.current,
      4,
      delta,
    );
    const p = smoothed.current;

    const t = clock.elapsedTime;
    const floatY = Math.sin(t * 0.8) * 0.08;
    const floatX = Math.sin(t * 0.5) * 0.03;
    const floatRotZ = Math.sin(t * 0.6) * 0.03;
    const idleRotY = t * 0.15;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      p * Math.PI * 2 + idleRotY,
      4,
      delta,
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.15 + p * 0.45,
      4,
      delta,
    );

    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      floatRotZ,
      4,
      delta,
    );

    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      0.4 - p * 1.2 + floatY,
      4,
      delta,
    );

    group.current.position.x = THREE.MathUtils.damp(
      group.current.position.x,
      p * 0.6 + floatX,
      4,
      delta,
    );

    const targetScale = 1 + p * 0.8;
    const newScale = THREE.MathUtils.damp(
      group.current.scale.x,
      targetScale,
      4,
      delta,
    );
    group.current.scale.setScalar(newScale);

    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      5 - p * 1.5,
      3,
      delta,
    );
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.7} color="#f7f0e4" />
      <directionalLight position={[5, 5, 5]} intensity={2.2} color="#fff1d6" />
      <directionalLight position={[-5, 3, 3]} intensity={1.4} color="#d4af37" />
      <directionalLight position={[0, 5, -5]} intensity={1.2} color="#fdf3df" />
      <Environment preset="apartment" environmentIntensity={0.8} />

      <group ref={group} scale={0.7} position={[1.2, 0, 0]}>
        <Ring />
      </group>
    </>
  );
}
