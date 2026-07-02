import React from 'react';
import { galleryMoments } from '../Assets/assetRegistry.jsx';
import GlassCard from '../Cards/GlassCard.jsx';

function GallerySection() {
  return (
    <section className="section-padding">
      <div className="section-inner lux-grid-3">
        {galleryMoments.map((item, index) => (
          <GlassCard key={item.title} style={{ minHeight: 340, borderRadius: 30, overflow: 'hidden' }} padding={0}>
            <div
              style={{
                minHeight: 340,
                position: 'relative',
                padding: 28,
                display: 'flex',
                alignItems: 'end',
                background:
                  index === 0
                    ? 'linear-gradient(180deg, rgba(255,255,255,0), rgba(4,6,10,0.82)), radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 24%), linear-gradient(135deg, #2a2d36, #090b10)'
                    : index === 1
                      ? 'linear-gradient(180deg, rgba(255,255,255,0), rgba(4,6,10,0.82)), radial-gradient(circle at 30% 30%, rgba(0,132,255,0.28), transparent 22%), linear-gradient(135deg, #090f19, #06070b)'
                      : 'linear-gradient(180deg, rgba(255,255,255,0), rgba(4,6,10,0.82)), radial-gradient(circle at 65% 30%, rgba(216,170,77,0.26), transparent 24%), linear-gradient(135deg, #201712, #08090d)'
              }}
            >
              <div>
                <div className="eyebrow">Moment {index + 1}</div>
                <h3 style={{ margin: '16px 0 10px', fontSize: '1.7rem' }}>{item.title}</h3>
                <p style={{ margin: 0, color: '#d4dae8', lineHeight: 1.7 }}>{item.caption}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

export default GallerySection;
