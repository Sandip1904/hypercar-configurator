import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import { interiorThemes } from '../Assets/assetRegistry.jsx';

function InteriorPanel() {
  const interiorMaterial = useConfiguratorStore((state) => state.interiorMaterial);
  const seatColor = useConfiguratorStore((state) => state.seatColor);
  const stitchColor = useConfiguratorStore((state) => state.stitchColor);
  const dashboardMode = useConfiguratorStore((state) => state.dashboardMode);
  const setInteriorMaterial = useConfiguratorStore((state) => state.setInteriorMaterial);
  const setSeatColor = useConfiguratorStore((state) => state.setSeatColor);
  const setStitchColor = useConfiguratorStore((state) => state.setStitchColor);
  const cycleDriveMode = useConfiguratorStore((state) => state.cycleDriveMode);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {interiorThemes.map((theme) => (
        <button
          key={theme.name}
          onClick={() => {
            setInteriorMaterial(theme.name);
            setSeatColor(theme.seat);
            setStitchColor(theme.stitch);
          }}
          style={{
            padding: 16,
            borderRadius: 18,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: interiorMaterial === theme.name ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#fff'
          }}
        >
          <span>{theme.name}</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: theme.seat }} />
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: theme.stitch }} />
          </span>
        </button>
      ))}
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Seat color</span>
        <input type="color" value={seatColor} onChange={(event) => setSeatColor(event.target.value)} aria-label="Seat color" style={{ width: '100%', height: 54, borderRadius: 16, background: 'transparent' }} />
      </label>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Stitch color</span>
        <input type="color" value={stitchColor} onChange={(event) => setStitchColor(event.target.value)} aria-label="Stitch color" style={{ width: '100%', height: 54, borderRadius: 16, background: 'transparent' }} />
      </label>
      <button onClick={cycleDriveMode} style={{ minHeight: 48, borderRadius: 16, background: 'rgba(255,255,255,0.06)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)' }}>
        Cycle drive mode · {dashboardMode}
      </button>
    </div>
  );
}

export default InteriorPanel;
