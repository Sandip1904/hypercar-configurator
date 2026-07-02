import React, { memo } from 'react';
import { motion } from 'framer-motion';

const PremiumButton = memo(function PremiumButton({
  children,
  onClick,
  variant = 'primary',
  icon: Icon,
  fullWidth = false,
  type = 'button',
  ariaLabel
}) {
  const styles = {
    primary: {
      background: 'linear-gradient(135deg, rgba(216,170,77,0.95), rgba(177,120,25,0.95))',
      color: '#06070a'
    },
    secondary: {
      background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
      color: '#f4f6fb'
    },
    ghost: {
      background: 'transparent',
      color: '#f5f7fb',
      border: '1px solid rgba(255,255,255,0.12)'
    }
  };

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      aria-label={ariaLabel || (typeof children === 'string' ? children : 'button')}
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        width: fullWidth ? '100%' : 'auto',
        minHeight: 48,
        borderRadius: 999,
        padding: '0 22px',
        border: styles[variant].border || '1px solid transparent',
        boxShadow: variant === 'primary' ? '0 18px 40px rgba(177,120,25,0.2)' : 'none',
        fontWeight: 700,
        letterSpacing: '0.02em',
        ...styles[variant]
      }}
    >
      {Icon ? <Icon size={18} /> : null}
      <span>{children}</span>
    </motion.button>
  );
});

export default PremiumButton;
