import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function CameraControlsPanel() {
  const cameraView = useConfiguratorStore((state) => state.cameraView);
  const autoRotate = useConfiguratorStore((state) => state.autoRotate);
  const steerAngle = useConfiguratorStore((state) => state.steerAngle);
  const headlights = useConfiguratorStore((state) => state.headlights);
  const ambientLights = useConfiguratorStore((state) => state.ambientLights);
  const hazards = useConfiguratorStore((state) => state.hazards);
  const brakeLights = useConfiguratorStore((state) => state.brakeLights);
  const spoilerDeployed = useConfiguratorStore((state) => state.spoilerDeployed);
  const volume = useConfiguratorStore((state) => state.volume);
  const setCameraView = useConfiguratorStore((state) => state.setCameraView);
  const setAutoRotate = useConfiguratorStore((state) => state.setAutoRotate);
  const setSteerAngle = useConfiguratorStore((state) => state.setSteerAngle);
  const setHeadlights = useConfiguratorStore((state) => state.setHeadlights);
  const setAmbientLights = useConfiguratorStore((state) => state.setAmbientLights);
  const setHazards = useConfiguratorStore((state) => state.setHazards);
  const setBrakeLights = useConfiguratorStore((state) => state.setBrakeLights);
  const setSpoilerDeployed = useConfiguratorStore((state) => state.setSpoilerDeployed);
  const setVolume = useConfiguratorStore((state) => state.setVolume);

  const views = ['front', 'rear', 'top', 'side', 'interior', 'engine', 'wheel', 'door', 'dashboard', 'free'];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {views.map((view) => (
          <button
            key={view}
            onClick={() => setCameraView(view)}
            style={{
              padding: '10px 14px',
              borderRadius: 999,
              background: cameraView === view ? 'rgba(216,170,77,0.18)' : 'rgba(255,255,255,0.05)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.08)',
              textTransform: 'capitalize'
            }}
          >
            {view}
          </button>
        ))}
      </div>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Steering angle · {steerAngle}°</span>
        <input type="range" min="-35" max="35" step="1" value={steerAngle} onChange={(event) => setSteerAngle(Number(event.target.value))} aria-label="Steering angle" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Auto rotation</span>
        <input type="checkbox" checked={autoRotate} onChange={(event) => setAutoRotate(event.target.checked)} aria-label="Auto rotation" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Headlights</span>
        <input type="checkbox" checked={headlights} onChange={(event) => setHeadlights(event.target.checked)} aria-label="Headlights" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Ambient lights</span>
        <input type="checkbox" checked={ambientLights} onChange={(event) => setAmbientLights(event.target.checked)} aria-label="Ambient lights" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Hazards</span>
        <input type="checkbox" checked={hazards} onChange={(event) => setHazards(event.target.checked)} aria-label="Hazards" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Brake lights</span>
        <input type="checkbox" checked={brakeLights} onChange={(event) => setBrakeLights(event.target.checked)} aria-label="Brake lights" />
      </label>
      <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>Deploy spoiler</span>
        <input type="checkbox" checked={spoilerDeployed} onChange={(event) => setSpoilerDeployed(event.target.checked)} aria-label="Deploy spoiler" />
      </label>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Master volume</span>
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Master volume" />
      </label>
    </div>
  );
}

export default CameraControlsPanel;
