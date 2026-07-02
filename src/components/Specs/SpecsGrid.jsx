import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import GlassCard from '../Cards/GlassCard.jsx';

function SpecsGrid() {
  const specs = useConfiguratorStore((state) => state.specs);
  const entries = [
    ['Horsepower', `${specs.horsepower} hp`],
    ['Torque', `${specs.torque} Nm`],
    ['Top speed', `${specs.topSpeed} km/h`],
    ['0-100 km/h', `${specs.zeroToHundred}s`],
    ['Quarter mile', `${specs.quarterMile}s`],
    ['Weight', `${specs.weight} kg`],
    ['Power-to-weight', `${specs.powerToWeight} hp/kg`],
    ['Drive type', specs.driveType]
  ];

  return (
    <section className="section-padding">
      <div className="section-inner">
        <div style={{ maxWidth: 680, marginBottom: 28 }}>
          <div className="eyebrow">Performance architecture</div>
          <h2 className="section-title">Numbers that justify the silhouette.</h2>
        </div>
        <div className="lux-grid-4">
          {entries.map(([label, value]) => (
            <GlassCard key={label} style={{ borderRadius: 24 }}>
              <div style={{ color: '#95a0b5', fontSize: 14 }}>{label}</div>
              <div style={{ fontSize: '1.9rem', fontWeight: 800, marginTop: 12 }}>{value}</div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpecsGrid;
