import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import GlassCard from '../Cards/GlassCard.jsx';

function PerformancePanel() {
  const specs = useConfiguratorStore((state) => state.specs);
  const rows = [
    ['Horsepower', `${specs.horsepower} hp`],
    ['Torque', `${specs.torque} Nm`],
    ['Top Speed', `${specs.topSpeed} km/h`],
    ['0-100', `${specs.zeroToHundred} sec`],
    ['Quarter Mile', `${specs.quarterMile} sec`],
    ['Weight', `${specs.weight} kg`],
    ['P/W', `${specs.powerToWeight} hp/kg`],
    ['Drive', specs.driveType],
    ['Transmission', specs.transmission],
    ['Fuel', specs.fuelType],
    ['Battery', specs.battery],
    ['Cd', specs.dragCoefficient.toFixed(2)]
  ];

  return (
    <GlassCard style={{ borderRadius: 26 }}>
      <div className="eyebrow">Performance ledger</div>
      <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span style={{ color: '#95a0b5' }}>{label}</span>
            <strong style={{ textAlign: 'right' }}>{value}</strong>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export default PerformancePanel;
