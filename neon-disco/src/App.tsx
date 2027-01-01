import React, { useEffect, useRef, useState } from 'react';
import { DiscoToggle } from './components/DiscoToggle';
import { LiquidGlassSurface } from './components/LiquidGlassDock';
import { AI_DISCO_TRACKS } from './audio/tracks';

export function App() {
  const [discoOn, setDiscoOn] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [trackId, setTrackId] = useState(AI_DISCO_TRACKS[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const dockRef = useRef<HTMLDivElement | null>(null);
  const dragY = useRef<number | null>(null);
  const swiped = useRef(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const closeOutside = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) setDrawerOpen(false);
    };
    window.addEventListener('pointerdown', closeOutside);
    return () => window.removeEventListener('pointerdown', closeOutside);
  }, [drawerOpen]);

  return (
    <main className={`app-root ${discoOn ? 'mode-on' : 'mode-off'}`}>
      <DiscoToggle checked={discoOn} onChange={setDiscoOn} soundEnabled={soundOn} trackId={trackId} />

      <div
        ref={dockRef}
        className="dock-anchor"
        onPointerDown={(e) => {
          dragY.current = e.clientY;
          swiped.current = false;
        }}
        onPointerMove={(e) => {
          if (dragY.current === null) return;
          const dy = dragY.current - e.clientY;
          if (dy > 16 && !drawerOpen) {
            swiped.current = true;
            setDrawerOpen(true);
            dragY.current = null;
          } else if (dy < -16 && drawerOpen) {
            swiped.current = true;
            setDrawerOpen(false);
            dragY.current = null;
          }
        }}
        onPointerUp={() => {
          dragY.current = null;
        }}
        onPointerCancel={() => {
          dragY.current = null;
        }}
      >
        <div className={`track-drawer ${drawerOpen ? 'is-open' : ''}`}>
          <LiquidGlassSurface darkMode={discoOn} radius={24} scale={20} className="track-drawer-box">
            <div className="drawer-handle" aria-hidden="true" />
            <div className="track-list" role="listbox" aria-label="AI Tracks">
              {AI_DISCO_TRACKS.map((t) => {
                const selected = t.id === trackId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={`track-item ${selected ? 'is-selected' : ''} ${selected && discoOn && soundOn ? 'is-playing' : ''}`}
                    style={{ '--accent': t.accent } as React.CSSProperties}
                    onClick={() => {
                      setTrackId(t.id);
                      setSoundOn(true);
                      if (!discoOn) setDiscoOn(true);
                    }}
                  >
                    <span className="track-eq" aria-hidden="true">
                      <span className="eq b1" />
                      <span className="eq b2" />
                      <span className="eq b3" />
                    </span>
                    <span className="track-title">{t.title}</span>
                    <span className="track-bpm">{t.bpm}</span>
                  </button>
                );
              })}
            </div>
          </LiquidGlassSurface>
        </div>

        <LiquidGlassSurface darkMode={discoOn} radius={999} scale={22} className="dock-pill">
          <div className="dock-row">
            <button
              type="button"
              className={`icon-btn ${soundOn ? '' : 'is-muted'} ${discoOn && soundOn ? 'is-playing' : ''}`}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Mute' : 'Unmute'}
              onClick={() => !swiped.current && setSoundOn((v) => !v)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity={soundOn ? '0.18' : '0'} />
                {soundOn ? (
                  <>
                    <path className="w1" d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path className="w2" d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </>
                ) : (
                  <>
                    <line x1="22" y1="9" x2="16" y2="15" />
                    <line x1="16" y1="9" x2="22" y2="15" />
                  </>
                )}
              </svg>
            </button>

            <span className="dock-sep" aria-hidden="true" />

            <button
              type="button"
              className={`icon-btn ${drawerOpen ? 'is-active' : ''}`}
              aria-expanded={drawerOpen}
              aria-label="Tracks"
              onClick={() => !swiped.current && setDrawerOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" fill="currentColor" fillOpacity="0.18" />
                <circle cx="18" cy="16" r="3" fill="currentColor" fillOpacity="0.18" />
              </svg>
            </button>
          </div>
        </LiquidGlassSurface>
      </div>
    </main>
  );
}

export default App;
