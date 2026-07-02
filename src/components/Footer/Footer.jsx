import React from 'react';
import { assetReferences } from '../Assets/assetRegistry.jsx';

function Footer() {
  return (
    <footer style={{ padding: '0 0 24px' }}>
      <div className="shell-content glass-panel" style={{ borderRadius: 28, padding: 24 }}>
        <div className="lux-grid-3">
          <div>
            <div className="eyebrow">Render system</div>
            <p style={{ color: '#aab2c5', lineHeight: 1.7 }}>{assetReferences.rendering}</p>
          </div>
          <div>
            <div className="eyebrow">Acoustic design</div>
            <p style={{ color: '#aab2c5', lineHeight: 1.7 }}>{assetReferences.audio}</p>
          </div>
          <div>
            <div className="eyebrow">Material pipeline</div>
            <p style={{ color: '#aab2c5', lineHeight: 1.7 }}>{assetReferences.textures}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
