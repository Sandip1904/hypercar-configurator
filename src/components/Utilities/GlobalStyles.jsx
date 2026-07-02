import React from 'react';

function GlobalStyles() {
  return (
    <style>{`
      :root {
        color-scheme: dark;
        --bg: #05060a;
        --bg-soft: rgba(14, 16, 22, 0.72);
        --panel: rgba(16, 18, 26, 0.62);
        --panel-strong: rgba(10, 12, 18, 0.88);
        --line: rgba(255, 255, 255, 0.08);
        --line-strong: rgba(255,255,255,0.16);
        --text: #f5f7fb;
        --muted: #a9b1c5;
        --gold: #d8aa4d;
        --red: #b00024;
        --shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
        --blur: blur(18px);
        --radius: 24px;
        --content: min(1440px, calc(100vw - 32px));
      }
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body {
        margin: 0;
        min-width: 320px;
        background:
          radial-gradient(circle at top right, rgba(216,170,77,0.12), transparent 25%),
          radial-gradient(circle at 20% 20%, rgba(36,86,255,0.14), transparent 28%),
          linear-gradient(180deg, #08090f 0%, #05060a 54%, #020306 100%);
        color: var(--text);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        overflow-x: hidden;
      }
      a { color: inherit; text-decoration: none; }
      button, input, select {
        font: inherit;
      }
      button {
        border: none;
        cursor: pointer;
      }
      button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
        outline: 2px solid rgba(216,170,77,0.95);
        outline-offset: 3px;
      }
      #root, .app-shell {
        min-height: 100vh;
      }
      .aurora-grid {
        display: grid;
        grid-template-rows: auto 1fr auto;
      }
      .shell-content, .section-inner {
        width: var(--content);
        margin: 0 auto;
      }
      .glass-panel {
        background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
        border: 1px solid var(--line);
        backdrop-filter: var(--blur);
        -webkit-backdrop-filter: var(--blur);
        box-shadow: var(--shadow);
      }
      .section-padding {
        padding: 96px 0;
      }
      .eyebrow {
        color: var(--gold);
        text-transform: uppercase;
        letter-spacing: 0.42em;
        font-size: 0.74rem;
      }
      .display-title {
        font-size: clamp(3rem, 8vw, 7rem);
        line-height: 0.92;
        letter-spacing: -0.06em;
        margin: 18px 0;
      }
      .section-title {
        font-size: clamp(2rem, 5vw, 4rem);
        line-height: 0.98;
        letter-spacing: -0.04em;
        margin: 0 0 16px;
      }
      .copy-large {
        color: var(--muted);
        font-size: clamp(1rem, 1.6vw, 1.15rem);
        line-height: 1.75;
      }
      .lux-grid-2 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
      }
      .lux-grid-3 {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 20px;
      }
      .lux-grid-4 {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 18px;
      }
      .tag {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border-radius: 999px;
        border: 1px solid var(--line-strong);
        background: rgba(255,255,255,0.04);
        color: #dbe0ef;
      }
      .scrollbar-thin::-webkit-scrollbar { width: 8px; height: 8px; }
      .scrollbar-thin::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.18);
        border-radius: 999px;
      }
      .ambient-ring {
        position: absolute;
        inset: auto;
        width: 480px;
        height: 480px;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.24;
        pointer-events: none;
      }
      @media (max-width: 1140px) {
        .lux-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lux-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 920px) {
        .section-padding { padding: 72px 0; }
        .lux-grid-2, .lux-grid-3, .lux-grid-4 { grid-template-columns: 1fr; }
      }
      @media (max-width: 640px) {
        :root { --content: calc(100vw - 20px); }
        .section-padding { padding: 56px 0; }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 0 rgba(216,170,77,0.0), 0 0 45px rgba(216,170,77,0.08); }
        50% { box-shadow: 0 0 0 rgba(216,170,77,0.0), 0 0 60px rgba(216,170,77,0.22); }
      }
      @keyframes drift {
        0% { transform: translate3d(0, 0, 0); }
        50% { transform: translate3d(0, -18px, 0); }
        100% { transform: translate3d(0, 0, 0); }
      }
    `}</style>
  );
}

export default GlobalStyles;
