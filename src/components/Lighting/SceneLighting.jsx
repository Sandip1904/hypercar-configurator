import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function SceneLighting() {
  const ambientLights = useConfiguratorStore((state) => state.ambientLights);
  const headlights = useConfiguratorStore((state) => state.headlights);
  const brakeLights = useConfiguratorStore((state) => state.brakeLights);

  return (
    <group>
      <ambientLight intensity={0.45} color="#d5def6" />
      <hemisphereLight intensity={0.55} color="#f4f7ff" groundColor="#15161e" />
      <directionalLight
        castShadow
        intensity={2.2}
        color="#ffffff"
        position={[6, 7, 8]}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={24}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <spotLight intensity={6} color="#fff6de" position={[0, 6, 0]} angle={0.42} penumbra={0.55} distance={22} />
      {ambientLights ? <pointLight intensity={1.6} color="#2da8ff" position={[0, 1.3, 0]} distance={5} /> : null}
      {headlights ? (
        <>
          <spotLight intensity={14} color="#dbeeff" position={[2.32, 0.88, 0.74]} angle={0.2} penumbra={0.7} distance={11} />
          <spotLight intensity={14} color="#dbeeff" position={[2.32, 0.88, -0.74]} angle={0.2} penumbra={0.7} distance={11} />
        </>
      ) : null}
      {brakeLights ? (
        <>
          <pointLight intensity={2.8} color="#ff443d" position={[-2.28, 0.72, 0.76]} distance={2.3} />
          <pointLight intensity={2.8} color="#ff443d" position={[-2.28, 0.72, -0.76]} distance={2.3} />
        </>
      ) : null}
    </group>
  );
}

export default SceneLighting;
