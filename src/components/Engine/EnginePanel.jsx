import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import PremiumButton from '../Buttons/PremiumButton.jsx';

function EnginePanel() {
  const engineRunning = useConfiguratorStore((state) => state.engineRunning);
  const rpm = useConfiguratorStore((state) => state.rpm);
  const hoodOpen = useConfiguratorStore((state) => state.hoodOpen);
  const setEngineRunning = useConfiguratorStore((state) => state.setEngineRunning);
  const setRpm = useConfiguratorStore((state) => state.setRpm);
  const setHoodOpen = useConfiguratorStore((state) => state.setHoodOpen);

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <PremiumButton onClick={() => setEngineRunning(!engineRunning)} fullWidth>
        {engineRunning ? 'Shut down powertrain' : 'Ignite powertrain'}
      </PremiumButton>
      <PremiumButton variant="secondary" onClick={() => setHoodOpen(!hoodOpen)} fullWidth>
        {hoodOpen ? 'Close engine cover' : 'Reveal engine bay'}
      </PremiumButton>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Throttle / RPM · {rpm}</span>
        <input
          type="range"
          min="900"
          max="6800"
          step="10"
          value={rpm}
          onChange={(event) => setRpm(Number(event.target.value))}
          aria-label="Throttle and RPM"
        />
      </label>
      <p style={{ margin: 0, color: '#aab2c5', lineHeight: 1.7 }}>
        Animated pistons, crankshaft motion, turbo spool, cooling fans, and exhaust heat respond in real time to the powertrain state.
      </p>
    </div>
  );
}

export default EnginePanel;
