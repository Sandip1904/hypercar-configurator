import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import { paintFamilies } from '../Assets/assetRegistry.jsx';

function PaintSelector() {
  const finish = useConfiguratorStore((state) => state.finish);
  const paintColor = useConfiguratorStore((state) => state.paintColor);
  const accentColor = useConfiguratorStore((state) => state.accentColor);
  const twoTone = useConfiguratorStore((state) => state.twoTone);
  const setPaintColor = useConfiguratorStore((state) => state.setPaintColor);
  const setAccentColor = useConfiguratorStore((state) => state.setAccentColor);
  const setFinish = useConfiguratorStore((state) => state.setFinish);
  const setTwoTone = useConfiguratorStore((state) => state.setTwoTone);

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div>
        <div style={{ color: '#95a0b5', marginBottom: 10 }}>Signature palette</div>
        <div style={{ display: 'grid', gap: 10 }}>
          {paintFamilies.map((paint) => (
            <button
              key={paint.name}
              onClick={() => {
                setPaintColor(paint.value);
                setFinish(paint.finish);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
                padding: 14,
                borderRadius: 18,
                background: paintColor === paint.value ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#fff'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: paint.value, border: '1px solid rgba(255,255,255,0.16)' }} />
                <span>
                  <strong>{paint.name}</strong>
                  <span style={{ display: 'block', color: '#95a0b5', marginTop: 4 }}>{paint.finish}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Custom paint</span>
        <input type="color" value={paintColor} onChange={(event) => setPaintColor(event.target.value)} aria-label="Custom paint color" style={{ width: '100%', height: 54, borderRadius: 16, background: 'transparent' }} />
      </label>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Accent stripe</span>
        <input type="color" value={accentColor} onChange={(event) => setAccentColor(event.target.value)} aria-label="Accent color" style={{ width: '100%', height: 54, borderRadius: 16, background: 'transparent' }} />
      </label>
      <div style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Finish</span>
        <select value={finish} onChange={(event) => setFinish(event.target.value)} aria-label="Paint finish" style={{ minHeight: 48, borderRadius: 16, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', padding: '0 14px' }}>
          {['Metallic', 'Gloss', 'Matte', 'Pearl', 'Chrome', 'Carbon', 'Forged Carbon', 'Candy', 'Reflective'].map((item) => (
            <option key={item} value={item} style={{ color: '#05060a' }}>{item}</option>
          ))}
        </select>
      </div>
      <button
        onClick={() => setTwoTone(!twoTone)}
        style={{
          minHeight: 48,
          borderRadius: 16,
          background: twoTone ? 'rgba(216,170,77,0.18)' : 'rgba(255,255,255,0.05)',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.08)'
        }}
      >
        {twoTone ? 'Two-tone enabled' : 'Enable two-tone'}
      </button>
    </div>
  );
}

export default PaintSelector;
