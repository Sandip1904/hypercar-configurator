import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import GlassCard from '../Cards/GlassCard.jsx';

function DashboardDisplay() {
  const rpm = useConfiguratorStore((state) => state.rpm);
  const dashboardMode = useConfiguratorStore((state) => state.dashboardMode);
  const engineRunning = useConfiguratorStore((state) => state.engineRunning);
  const speedEstimate = Math.min(442, Math.round((rpm / 6800) * 442));

  return (
    <GlassCard style={{ borderRadius: 26 }}>
      <div className="eyebrow">Digital cluster</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16, marginTop: 16 }}>
        <div>
          <div style={{ color: '#95a0b5', fontSize: 13 }}>Mode</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{dashboardMode}</div>
        </div>
        <div>
          <div style={{ color: '#95a0b5', fontSize: 13 }}>RPM</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{rpm}</div>
        </div>
        <div>
          <div style={{ color: '#95a0b5', fontSize: 13 }}>Speed</div>
          <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{speedEstimate} km/h</div>
        </div>
      </div>
      <div style={{ marginTop: 18, height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <div style={{ width: `${Math.min(100, (rpm / 6800) * 100)}%`, height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #d8aa4d, #ff5b5b)' }} />
      </div>
      <div style={{ marginTop: 18, color: engineRunning ? '#8fe1a8' : '#8f97a8' }}>{engineRunning ? 'Powertrain online' : 'Powertrain in standby'}</div>
    </GlassCard>
  );
}

export default DashboardDisplay;
