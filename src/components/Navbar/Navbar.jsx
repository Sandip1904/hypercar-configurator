import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function Navbar() {
  const location = useLocation();
  const mute = useConfiguratorStore((state) => state.mute);
  const setMute = useConfiguratorStore((state) => state.setMute);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 60, padding: '18px 0 0' }}>
      <div
        className="shell-content glass-panel"
        style={{
          borderRadius: 999,
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 18
        }}
      >
        <NavLink to="/" aria-label="Aurora Hyper GT home" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #f3d28e, #835411)',
              display: 'grid',
              placeItems: 'center',
              color: '#05060a',
              fontWeight: 900
            }}
          >
            A
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.35em', color: '#d8aa4d' }}>AURORA</div>
            <div style={{ fontWeight: 700 }}>Hyper GT Atelier</div>
          </div>
        </NavLink>
        <nav aria-label="Primary" style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {[
            ['/', 'Overview'],
            ['/configurator', 'Configurator']
          ].map(([href, label]) => {
            const active = location.pathname === href;
            return (
              <NavLink
                key={href}
                to={href}
                style={{
                  padding: '12px 16px',
                  borderRadius: 999,
                  background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: `1px solid ${active ? 'rgba(255,255,255,0.18)' : 'transparent'}`,
                  color: active ? '#fff' : '#bac2d5'
                }}
              >
                {label}
              </NavLink>
            );
          })}
          <button
            onClick={() => setMute(!mute)}
            aria-label={mute ? 'Unmute audio' : 'Mute audio'}
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff'
            }}
          >
            {mute ? <FiVolumeX size={18} /> : <FiVolume2 size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
