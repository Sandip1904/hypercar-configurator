import React from 'react';
import { motion } from 'framer-motion';

function LoadingScreen({ compact = false }) {
  return (
    <div
      aria-live="polite"
      aria-busy="true"
      style={{
        minHeight: compact ? '60vh' : '100vh',
        display: 'grid',
        placeItems: 'center',
        background: 'radial-gradient(circle at top, rgba(216,170,77,0.14), transparent 26%), #05060a'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        style={{ textAlign: 'center' }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.3, ease: 'linear' }}
          style={{
            width: 86,
            height: 86,
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.08)',
            borderTopColor: 'rgba(216,170,77,0.9)',
            margin: '0 auto 24px',
            boxShadow: '0 0 60px rgba(216,170,77,0.16)'
          }}
        />
        <div className="eyebrow">AURORA HYPER GT</div>
        <h1 style={{ margin: '14px 0 8px', fontSize: compact ? '2rem' : '3rem', letterSpacing: '-0.05em' }}>
          Calibrating the studio
        </h1>
        <p style={{ color: '#98a1b5', margin: 0 }}>Loading real-time lighting, materials, and cockpit systems.</p>
      </motion.div>
    </div>
  );
}

export default LoadingScreen;
