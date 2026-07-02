import React, { memo } from 'react';

const GlassCard = memo(function GlassCard({ children, style, padding = 24 }) {
  return (
    <div
      className="glass-panel"
      style={{
        borderRadius: 26,
        padding,
        position: 'relative',
        overflow: 'hidden',
        ...style
      }}
    >
      {children}
    </div>
  );
});

export default GlassCard;
