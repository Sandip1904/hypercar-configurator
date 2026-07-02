import React from 'react';
import { Html } from '@react-three/drei';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

const hotspots = [
  { key: 'engine', label: 'Engine', position: [-1.35, 1.25, 0] },
  { key: 'seats', label: 'Seats', position: [0, 1.12, 0] },
  { key: 'dashboard', label: 'Dash', position: [1.25, 1.16, 0] },
  { key: 'brakes', label: 'Brakes', position: [1.8, 0.55, 1.2] },
  { key: 'spoiler', label: 'Spoiler', position: [-2.2, 1.35, 0] },
  { key: 'diffuser', label: 'Diffuser', position: [-2.35, 0.45, 0] },
  { key: 'turbo', label: 'Turbo', position: [-0.95, 1.1, -0.45] },
  { key: 'battery', label: 'Battery', position: [0, 0.55, 0] },
  { key: 'suspension', label: 'Suspension', position: [-0.55, 0.4, -1.14] }
];

function HotspotLayer() {
  const setActiveHotspot = useConfiguratorStore((state) => state.setActiveHotspot);
  const activeHotspot = useConfiguratorStore((state) => state.activeHotspot);

  return (
    <group>
      {hotspots.map((hotspot) => (
        <group key={hotspot.key} position={hotspot.position}>
          <mesh onClick={() => setActiveHotspot(hotspot.key)}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={activeHotspot === hotspot.key ? '#ffd78a' : '#ffffff'} />
          </mesh>
          <Html distanceFactor={8} transform occlude position={[0, 0.16, 0]}>
            <button
              onClick={() => setActiveHotspot(hotspot.key)}
              style={{
                padding: '8px 10px',
                borderRadius: 999,
                background: activeHotspot === hotspot.key ? 'rgba(216,170,77,0.95)' : 'rgba(10,12,18,0.75)',
                color: activeHotspot === hotspot.key ? '#05060a' : '#fff',
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                backdropFilter: 'blur(8px)'
              }}
            >
              {hotspot.label}
            </button>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default HotspotLayer;
