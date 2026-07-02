import React, { useEffect, useMemo, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function CameraRig() {
  const { camera, gl } = useThree();
  const controlsRef = useRef(null);
  const cameraView = useConfiguratorStore((state) => state.cameraView);
  const autoRotate = useConfiguratorStore((state) => state.autoRotate);
  const presets = useConfiguratorStore((state) => state.cameraPresets);

  const targetPreset = useMemo(() => presets[cameraView] || presets.free, [presets, cameraView]);
  const desiredPosition = useMemo(() => new THREE.Vector3(...targetPreset.position), [targetPreset]);
  const desiredTarget = useMemo(() => new THREE.Vector3(...targetPreset.target), [targetPreset]);

  useEffect(() => {
    camera.near = 0.1;
    camera.far = 50;
    camera.fov = cameraView === 'interior' || cameraView === 'dashboard' ? 58 : 40;
    camera.updateProjectionMatrix();
  }, [camera, cameraView]);

  useFrame((_, delta) => {
    const lerpFactor = 1 - Math.exp(-delta * 2.5);
    camera.position.lerp(desiredPosition, lerpFactor);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, lerpFactor);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      args={[camera, gl.domElement]}
      autoRotate={autoRotate && cameraView === 'free'}
      autoRotateSpeed={0.55}
      enablePan={cameraView === 'free'}
      enableZoom
      maxDistance={10}
      minDistance={cameraView === 'interior' ? 0.55 : 2.2}
      dampingFactor={0.08}
      enableDamping
      minPolarAngle={0.3}
      maxPolarAngle={1.55}
    />
  );
}

export default CameraRig;
