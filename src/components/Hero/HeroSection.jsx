import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FaArrowRight, FaRegStar } from 'react-icons/fa';
import FloatingParticles from '../UI/FloatingParticles.jsx';
import PremiumButton from '../Buttons/PremiumButton.jsx';
import GlassCard from '../Cards/GlassCard.jsx';
import { performanceHighlights } from '../Assets/assetRegistry.jsx';

function HeroSection() {
  const titleRef = useRef(null);
  const ctaRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  const mouseGradient = useMemo(
    () => `radial-gradient(circle at ${50 + offset.x * 10}% ${30 + offset.y * 10}%, rgba(255,255,255,0.15), transparent 22%)`,
    [offset]
  );

  return (
    <section
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        setOffset({ x, y });
      }}
      style={{
        position: 'relative',
        minHeight: 'calc(100vh - 120px)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="ambient-ring" style={{ top: '-10%', right: '-6%', background: 'rgba(216,170,77,0.45)' }} />
      <div className="ambient-ring" style={{ bottom: '-18%', left: '-10%', background: 'rgba(36,86,255,0.35)' }} />
      <FloatingParticles count={30} />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `${mouseGradient}, linear-gradient(120deg, rgba(255,255,255,0.06), transparent 50%)`
        }}
      />
      <div className="shell-content" style={{ position: 'relative', zIndex: 2, padding: '80px 0 60px' }}>
        <div className="lux-grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Commission a new icon</div>
            <h1 ref={titleRef} className="display-title">
              Luxury hypercar
              <br />
              configurator studio
            </h1>
            <p className="copy-large" style={{ maxWidth: 650 }}>
              A production-grade React experience blending studio-grade lighting, immersive 3D control, tactile motion,
              and handcrafted materials in a luxury automotive interface.
            </p>
            <div ref={ctaRef} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
              <Link to="/configurator">
                <PremiumButton icon={FaArrowRight}>Launch configurator</PremiumButton>
              </Link>
              <a href="#highlights">
                <PremiumButton variant="secondary" icon={FaRegStar}>Explore craft</PremiumButton>
              </a>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
              <span className="tag">React + React Three Fiber</span>
              <span className="tag">Premium motion system</span>
              <span className="tag">Responsive luxury UI</span>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            style={{ perspective: 1200 }}
          >
            <GlassCard style={{ minHeight: 470, transform: `rotateY(${offset.x * 8}deg) rotateX(${offset.y * -8}deg)` }}>
              <div
                style={{
                  position: 'absolute',
                  inset: 16,
                  borderRadius: 22,
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02)), radial-gradient(circle at top right, rgba(216,170,77,0.22), transparent 26%), #0b0d12'
                }}
              />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 18, alignItems: 'flex-start' }}>
                  <div>
                    <div className="eyebrow">Active performance profile</div>
                    <h2 style={{ margin: '18px 0 6px', fontSize: '2rem', letterSpacing: '-0.04em' }}>Aurora Hyper GT</h2>
                    <p style={{ color: '#aab2c5', maxWidth: 360 }}>Designed to feel like a private commission from a premier automotive visualization atelier.</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2.6rem', fontWeight: 800 }}>1480 hp</div>
                    <div style={{ color: '#9da5b8' }}>Combined output</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 14, marginTop: 36 }}>
                  {performanceHighlights.map((highlight) => (
                    <div
                      key={highlight}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '14px 16px',
                        borderRadius: 18,
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)'
                      }}
                    >
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#d8aa4d' }} />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
