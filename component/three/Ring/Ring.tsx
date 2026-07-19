"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

export default function Ring() {
  const { scene } = useGLTF(
    "/models/uploads_files_7173624_Lotus+engagement+ring+solitaire+diamond+ring+STL+3D+Printable.glb",
  );

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;

      child.castShadow = true;
      child.receiveShadow = true;

      const name = child.name.toLowerCase();

      if (
        name.includes("diamond") ||
        name.includes("gem") ||
        name.includes("stone") ||
        name.includes("crystal")
      ) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: "#ffffff",
          transmission: 1,
          ior: 2.42,
          thickness: 2,
          roughness: 0,
          metalness: 0,
          transparent: true,
          opacity: 1,
          envMapIntensity: 4,
        });
      } else {
        child.material = new THREE.MeshPhysicalMaterial({
          color: "#D4AF37",
          metalness: 1,
          roughness: 0.08,
          clearcoat: 1,
          clearcoatRoughness: 0,
          envMapIntensity: 3,
        });
      }
    });
  }, [scene]);
  return (
    <primitive
      object={scene}
      scale={0.45}
      position={[0, 0, 0]}
      rotation={[0.75, 2.2, -0.6]}
    />
  );
}

useGLTF.preload(
  "/models/uploads_files_7173624_Lotus+engagement+ring+solitaire+diamond+ring+STL+3D+Printable.glb",
);
