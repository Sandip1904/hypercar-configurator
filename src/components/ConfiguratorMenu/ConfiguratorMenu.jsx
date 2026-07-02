import React, { memo, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCarSide, FaPalette, FaSlidersH, FaTachometerAlt, FaTools } from 'react-icons/fa';
import { MdOutlineAirlineSeatReclineNormal } from 'react-icons/md';
import GlassCard from '../Cards/GlassCard.jsx';
import PaintSelector from '../PaintSelector/PaintSelector.jsx';
import WheelSelector from '../WheelSelector/WheelSelector.jsx';
import DoorControls from '../DoorControls/DoorControls.jsx';
import InteriorPanel from '../Interior/InteriorPanel.jsx';
import DashboardDisplay from '../Dashboard/DashboardDisplay.jsx';
import SeatConfigurator from '../Seats/SeatConfigurator.jsx';
import EnginePanel from '../Engine/EnginePanel.jsx';
import PerformancePanel from '../Performance/PerformancePanel.jsx';
import CameraControlsPanel from '../Controls/CameraControlsPanel.jsx';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

const tabs = [
  { key: 'paint', label: 'Paint', icon: FaPalette },
  { key: 'wheels', label: 'Wheels', icon: FaCarSide },
  { key: 'controls', label: 'Body', icon: FaTools },
  { key: 'interior', label: 'Interior', icon: MdOutlineAirlineSeatReclineNormal },
  { key: 'performance', label: 'Performance', icon: FaTachometerAlt },
  { key: 'camera', label: 'Camera', icon: FaSlidersH }
];

const ConfiguratorMenu = memo(function ConfiguratorMenu() {
  const activePanel = useConfiguratorStore((state) => state.activePanel);
  const setActivePanel = useConfiguratorStore((state) => state.setActivePanel);

  const panelContent = useMemo(() => {
    switch (activePanel) {
      case 'paint':
        return <PaintSelector />;
      case 'wheels':
        return <WheelSelector />;
      case 'controls':
        return (
          <div style={{ display: 'grid', gap: 18 }}>
            <DoorControls />
            <EnginePanel />
          </div>
        );
      case 'interior':
        return (
          <div style={{ display: 'grid', gap: 18 }}>
            <InteriorPanel />
            <DashboardDisplay />
            <SeatConfigurator />
          </div>
        );
      case 'performance':
        return <PerformancePanel />;
      case 'camera':
        return <CameraControlsPanel />;
      default:
        return <PaintSelector />;
    }
  }, [activePanel]);

  return (
    <GlassCard style={{ borderRadius: 30, height: '100%', minHeight: 680 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, height: '100%' }}>
        <div>
          <div className="eyebrow">Commission controls</div>
          <h2 style={{ margin: '18px 0 8px', fontSize: '2rem', letterSpacing: '-0.05em' }}>Aurora atelier</h2>
          <p style={{ margin: 0, color: '#aab2c5', lineHeight: 1.7 }}>
            Configure exterior surfaces, cockpit tailoring, performance theater, and cinematic viewpoints.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActivePanel(key)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 16px',
                borderRadius: 999,
                background: activePanel === key ? 'rgba(216,170,77,0.18)' : 'rgba(255,255,255,0.04)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.08)'
              }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activePanel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            style={{ flex: 1, overflow: 'auto' }}
            className="scrollbar-thin"
          >
            {panelContent}
          </motion.div>
        </AnimatePresence>
      </div>
    </GlassCard>
  );
});

export default ConfiguratorMenu;
