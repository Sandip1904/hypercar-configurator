import { useMemo } from 'react';
import * as THREE from 'three';

export function usePaintMaterial(color, finish) {
  return useMemo(() => {
    const finishMap = {
      Metallic: { metalness: 0.78, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 },
      Gloss: { metalness: 0.55, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 },
      Matte: { metalness: 0.25, roughness: 0.48, clearcoat: 0.3, clearcoatRoughness: 0.28 },
      Pearl: { metalness: 0.64, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05 },
      Chrome: { metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02 },
      Carbon: { metalness: 0.55, roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.12 },
      'Forged Carbon': { metalness: 0.35, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.1 },
      'Candy': { metalness: 0.7, roughness: 0.13, clearcoat: 1, clearcoatRoughness: 0.04 },
      Reflective: { metalness: 0.92, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.02 }
    };
    return new THREE.MeshPhysicalMaterial({
      color,
      transmission: 0,
      reflectivity: 1,
      ior: 1.52,
      sheen: 0.2,
      sheenRoughness: 0.15,
      sheenColor: new THREE.Color('#ffffff'),
      envMapIntensity: 1.6,
      ...finishMap[finish]
    });
  }, [color, finish]);
}

export function useWheelMaterial(color) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.95,
        roughness: 0.22,
        clearcoat: 0.65,
        envMapIntensity: 1.4
      }),
    [color]
  );
}

export function useTrimMaterial(color = '#15171c') {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.45,
        roughness: 0.38,
        clearcoat: 0.3,
        envMapIntensity: 1.1
      }),
    [color]
  );
}
