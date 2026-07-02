import React from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import { caliperPalette, wheelStyles } from '../Assets/assetRegistry.jsx';

function WheelSelector() {
  const wheelStyle = useConfiguratorStore((state) => state.wheelStyle);
  const wheelSize = useConfiguratorStore((state) => state.wheelSize);
  const wheelColor = useConfiguratorStore((state) => state.wheelColor);
  const caliperColor = useConfiguratorStore((state) => state.caliperColor);
  const brakeDisc = useConfiguratorStore((state) => state.brakeDisc);
  const tireBranding = useConfiguratorStore((state) => state.tireBranding);
  const setWheelStyle = useConfiguratorStore((state) => state.setWheelStyle);
  const setWheelSize = useConfiguratorStore((state) => state.setWheelSize);
  const setWheelColor = useConfiguratorStore((state) => state.setWheelColor);
  const setCaliperColor = useConfiguratorStore((state) => state.setCaliperColor);
  const setBrakeDisc = useConfiguratorStore((state) => state.setBrakeDisc);
  const setTireBranding = useConfiguratorStore((state) => state.setTireBranding);

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div style={{ display: 'grid', gap: 10 }}>
        {wheelStyles.map((style) => (
          <button
            key={style.name}
            onClick={() => setWheelStyle(style.name)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14,
              padding: 16,
              borderRadius: 18,
              background: wheelStyle === style.name ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff'
            }}
          >
            <span>{style.name}</span>
            <span style={{ color: '#95a0b5' }}>{style.surface}</span>
          </button>
        ))}
      </div>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Wheel size {wheelSize}\"</span>
        <input type="range" min="20" max="23" step="1" value={wheelSize} onChange={(event) => setWheelSize(Number(event.target.value))} aria-label="Wheel size" />
      </label>
      <label style={{ display: 'grid', gap: 10 }}>
        <span style={{ color: '#95a0b5' }}>Wheel finish</span>
        <input type="color" value={wheelColor} onChange={(event) => setWheelColor(event.target.value)} aria-label="Wheel color" style={{ width: '100%', height: 54, borderRadius: 16, background: 'transparent' }} />
      </label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {caliperPalette.map((color) => (
          <button
            key={color}
            onClick={() => setCaliperColor(color)}
            aria-label={`Select caliper color ${color}`}
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              border: caliperColor === color ? '2px solid #fff' : '1px solid rgba(255,255,255,0.16)',
              background: color
            }}
          />
        ))}
      </div>
      <select value={brakeDisc} onChange={(event) => setBrakeDisc(event.target.value)} aria-label="Brake disc style" style={{ minHeight: 48, borderRadius: 16, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', padding: '0 14px' }}>
        {['Carbon Ceramic', 'Slotted Steel', 'Track Ventilated'].map((item) => (
          <option key={item} value={item} style={{ color: '#05060a' }}>{item}</option>
        ))}
      </select>
      <select value={tireBranding} onChange={(event) => setTireBranding(event.target.value)} aria-label="Tire branding" style={{ minHeight: 48, borderRadius: 16, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', padding: '0 14px' }}>
        {['P Zero Trofeo R', 'Cup 2 R', 'Sport Contact 7'].map((item) => (
          <option key={item} value={item} style={{ color: '#05060a' }}>{item}</option>
        ))}
      </select>
    </div>
  );
}

export default WheelSelector;
