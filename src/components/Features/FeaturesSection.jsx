import React from 'react';
import { FaCarSide, FaPalette, FaRocket, FaSlidersH } from 'react-icons/fa';
import GlassCard from '../Cards/GlassCard.jsx';

const features = [
  {
    icon: FaCarSide,
    title: 'Immersive 3D craft',
    copy: 'Procedural hypercar surfaces, active aero, engine animation, glass, carbon, leather, and raycast-driven hotspots.'
  },
  {
    icon: FaPalette,
    title: 'Material atelier',
    copy: 'Live paint finishes, forged and carbon wheel families, caliper palettes, interior themes, and two-tone composition.'
  },
  {
    icon: FaRocket,
    title: 'Performance theater',
    copy: 'Drive-mode transitions, RPM simulation, lighting behavior, deployable aero, engine reveal, and cockpit dashboards.'
  },
  {
    icon: FaSlidersH,
    title: 'Production UI system',
    copy: 'Component-driven glassmorphism, keyboard access, responsive layouts, lazy loading, and polished motion architecture.'
  }
];

function FeaturesSection() {
  return (
    <section id="highlights" className="section-padding">
      <div className="section-inner">
        <div style={{ maxWidth: 760, marginBottom: 28 }}>
          <div className="eyebrow">Experience pillars</div>
          <h2 className="section-title">Studio-grade interaction designed for luxury performance brands.</h2>
          <p className="copy-large">
            Every surface, control, and transition is built to evoke the confidence of a flagship automotive configurator while remaining fully componentized and extendable.
          </p>
        </div>
        <div className="lux-grid-4">
          {features.map(({ icon: Icon, title, copy }) => (
            <GlassCard key={title} style={{ borderRadius: 28, minHeight: 260 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 18,
                  display: 'grid',
                  placeItems: 'center',
                  background: 'linear-gradient(180deg, rgba(216,170,77,0.22), rgba(216,170,77,0.08))',
                  color: '#f3d28e'
                }}
              >
                <Icon size={22} />
              </div>
              <h3 style={{ fontSize: '1.4rem', margin: '22px 0 12px' }}>{title}</h3>
              <p style={{ margin: 0, color: '#aab2c5', lineHeight: 1.75 }}>{copy}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
