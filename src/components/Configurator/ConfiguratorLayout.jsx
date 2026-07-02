import React, { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import ConfiguratorMenu from '../ConfiguratorMenu/ConfiguratorMenu.jsx';
import CarScene from '../CarViewer/CarScene.jsx';
import GlassCard from '../Cards/GlassCard.jsx';
import InfoPanel from '../Panels/InfoPanel.jsx';
import FeatureModal from '../Modals/FeatureModal.jsx';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';
import { hotspotContent } from '../Assets/assetRegistry.jsx';

function ConfiguratorLayout() {
  const activeHotspot = useConfiguratorStore((state) => state.activeHotspot);
  const activeModal = useConfiguratorStore((state) => state.activeModal);
  const setActiveHotspot = useConfiguratorStore((state) => state.setActiveHotspot);
  const setActiveModal = useConfiguratorStore((state) => state.setActiveModal);
  const paintColor = useConfiguratorStore((state) => state.paintColor);
  const wheelStyle = useConfiguratorStore((state) => state.wheelStyle);
  const finish = useConfiguratorStore((state) => state.finish);
  const dashboardMode = useConfiguratorStore((state) => state.dashboardMode);

  const hotspot = useMemo(() => (activeHotspot ? hotspotContent[activeHotspot] : null), [activeHotspot]);

  return (
    <section className="shell-content" style={{ padding: '28px 0 32px' }}>
      <div className="lux-grid-2" style={{ alignItems: 'stretch', gridTemplateColumns: 'minmax(350px, 420px) minmax(0, 1fr)' }}>
        <ConfiguratorMenu />
        <div style={{ position: 'relative', minHeight: 780 }}>
          <GlassCard style={{ borderRadius: 34, minHeight: 780, padding: 14 }}>
            <div style={{ position: 'absolute', inset: 18, pointerEvents: 'none', borderRadius: 28, border: '1px solid rgba(255,255,255,0.04)' }} />
            <div style={{ position: 'absolute', top: 26, left: 28, zIndex: 4 }}>
              <div className="eyebrow">Live studio view</div>
              <h2 style={{ margin: '14px 0 8px', fontSize: '2.2rem' }}>Aurora Hyper GT</h2>
              <p style={{ margin: 0, color: '#aab2c5' }}>{finish} · {wheelStyle} · {dashboardMode}</p>
            </div>
            <div style={{ position: 'absolute', right: 28, top: 24, zIndex: 4, display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'end' }}>
              <span className="tag">Paint {paintColor.toUpperCase()}</span>
              <span className="tag">Click hotspots</span>
            </div>
            <CarScene />
            <AnimatePresence>
              {hotspot ? (
                <InfoPanel
                  title={hotspot.title}
                  description={hotspot.description}
                  onClose={() => setActiveHotspot(null)}
                >
                  <button
                    onClick={() => setActiveModal('feature')}
                    style={{ minHeight: 46, padding: '0 18px', borderRadius: 999, color: '#06070a', background: 'linear-gradient(135deg, #d8aa4d, #f0ca83)', fontWeight: 700 }}
                  >
                    Expand technical brief
                  </button>
                </InfoPanel>
              ) : null}
            </AnimatePresence>
          </GlassCard>
        </div>
      </div>
      <FeatureModal
        open={activeModal === 'feature' && Boolean(hotspot)}
        title={hotspot?.title || 'Feature'}
        body={hotspot ? `${hotspot.description} The layout is structured for premium production adaptation, allowing future glTF replacement, audio layering, and commerce integration without changing the UI architecture.` : ''}
        onClose={() => setActiveModal(null)}
      />
    </section>
  );
}

export default ConfiguratorLayout;
