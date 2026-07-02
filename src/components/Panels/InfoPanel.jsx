import React from 'react';
import { motion } from 'framer-motion';
import { IoClose } from 'react-icons/io5';
import GlassCard from '../Cards/GlassCard.jsx';

function InfoPanel({ title, description, children, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 26 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 26 }}
      transition={{ duration: 0.32 }}
      style={{ position: 'absolute', right: 0, top: 0, width: 'min(420px, 100%)', zIndex: 12 }}
    >
      <GlassCard style={{ borderRadius: 28 }}>
        <div style={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div className="eyebrow">Feature insight</div>
            <h3 style={{ margin: '14px 0 10px', fontSize: '1.6rem' }}>{title}</h3>
            <p style={{ color: '#aab2c5', lineHeight: 1.7, margin: 0 }}>{description}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close panel"
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff'
            }}
          >
            <IoClose size={22} />
          </button>
        </div>
        {children ? <div style={{ marginTop: 22 }}>{children}</div> : null}
      </GlassCard>
    </motion.div>
  );
}

export default InfoPanel;
