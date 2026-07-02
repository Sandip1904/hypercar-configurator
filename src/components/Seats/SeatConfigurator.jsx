import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function SeatConfigurator() {
  const seatColor = useConfiguratorStore((state) => state.seatColor);
  const stitchColor = useConfiguratorStore((state) => state.stitchColor);
  const interiorMaterial = useConfiguratorStore((state) => state.interiorMaterial);

  return (
    <div
      className="glass-panel"
      style={{
        borderRadius: 26,
        padding: 22,
        display: 'grid',
        gap: 12
      }}
    >
      <div className="eyebrow">Seat architecture</div>
      <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{interiorMaterial}</div>
      <div style={{ display: 'flex', gap: 14 }}>
        <div style={{ flex: 1, height: 96, borderRadius: 20, background: `linear-gradient(180deg, ${seatColor}, #111)` }} />
        <div style={{ flex: 1, height: 96, borderRadius: 20, background: `linear-gradient(180deg, ${stitchColor}, #7e6a4a)` }} />
      </div>
      <p style={{ color: '#aab2c5', lineHeight: 1.7, margin: 0 }}>
        Monocoque bucket seats integrate belt routing, ventilated center channels, and contrast stitching that updates instantly across the cockpit.
      </p>
    </div>
  );
}

export default SeatConfigurator;
