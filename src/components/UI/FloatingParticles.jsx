import React, { memo, useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = memo(function FloatingParticles({ count = 22 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 2 + Math.random() * 5,
        delay: Math.random() * 2,
        duration: 4 + Math.random() * 6,
        opacity: 0.18 + Math.random() * 0.4
      })),
    [count]
  );

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          animate={{ y: [0, -24, 0], opacity: [particle.opacity, particle.opacity * 1.4, particle.opacity] }}
          transition={{ repeat: Infinity, duration: particle.duration, delay: particle.delay }}
          style={{
            position: 'absolute',
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.9), rgba(216,170,77,0.2))',
            boxShadow: '0 0 16px rgba(255,255,255,0.3)'
          }}
        />
      ))}
    </div>
  );
});

export default FloatingParticles;
