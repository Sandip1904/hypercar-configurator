import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function FeatureModal({ open, title, body, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'grid',
            placeItems: 'center',
            zIndex: 90,
            padding: 20
          }}
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel"
            style={{ width: 'min(720px, 100%)', borderRadius: 28, padding: 30 }}
          >
            <div className="eyebrow">Expanded feature</div>
            <h3 style={{ fontSize: '2rem', margin: '16px 0 10px' }}>{title}</h3>
            <p style={{ color: '#aab2c5', lineHeight: 1.8, margin: 0 }}>{body}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default FeatureModal;
