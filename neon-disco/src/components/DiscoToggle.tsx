import React, { useEffect, useRef } from 'react';
import { DiscoAudioEngine } from '../audio/discoAudioEngine';
import { createDiscoScene } from '../scene/createDiscoScene';

export interface DiscoToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  soundEnabled?: boolean;
  trackId?: string;
}

const SILENT_BEAT_SEC = 60 / 122;

export const DiscoToggle: React.FC<DiscoToggleProps> = ({
  checked,
  onChange,
  soundEnabled = true,
  trackId = '70s-funk',
}) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<DiscoAudioEngine | null>(null);
  const wakeRef = useRef(() => {});
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const st = useRef({
    target: checked ? 1 : 0, progress: checked ? 1 : 0, vel: 0, yaw: 0.42, pitch: 0,
    lastBeat: 0, px: 0, py: 0, tPx: 0, tPy: 0, hover: 0, tHover: 0,
    drag: false, moved: false, startX: 0, startP: 0, sound: soundEnabled,
  });

  const commit = (next: boolean) => {
    audioRef.current?.unlock();
    audioRef.current?.playSwitchClick(next);
    st.current.target = next ? 1 : 0;
    wakeRef.current();
    onChangeRef.current(next);
  };

  useEffect(() => {
    const nextT = checked ? 1 : 0;
    if (st.current.target !== nextT) {
      st.current.target = nextT;
      audioRef.current?.unlock();
      audioRef.current?.playSwitchClick(checked);
      wakeRef.current();
    }
  }, [checked]);

  useEffect(() => {
    st.current.sound = soundEnabled;
    audioRef.current?.setMuted(!soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    audioRef.current?.selectTrack(trackId);
  }, [trackId]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const audio = new DiscoAudioEngine();
    audio.setMuted(!st.current.sound);
    audioRef.current = audio;

    const gpu = createDiscoScene(el);
    let rafId = 0;
    let lastT = performance.now() * 0.001;

    const tick = () => {
      rafId = 0;
      if (document.hidden) return;
      const now = performance.now() * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, now - lastT));
      lastT = now;

      const s = st.current;
      const prevP = s.progress;
      if (!s.drag) {
        s.vel += (31.36 * (s.target - s.progress) - 11.2 * s.vel) * dt;
        s.progress += s.vel * dt;
        if (Math.abs(s.target - s.progress) < 0.0004 && Math.abs(s.vel) < 0.001) {
          s.progress = s.target;
          s.vel = 0;
        }
        s.progress = Math.max(0, Math.min(1, s.progress));
      }

      audio.updateProgress(s.progress);
      if (s.progress > 0.55 && !s.sound && now - s.lastBeat >= SILENT_BEAT_SEC) {
        audio.injectVisualBeat(0.92);
        s.lastBeat = now;
      }
      const beat = audio.sampleBeatPulse(dt);

      s.yaw += (s.progress - prevP) * 2.55 + s.progress * s.progress * 0.68 * dt;
      s.pitch = Math.sin(now * 1.15) * 0.03 * s.progress;

      const lp = 1 - Math.exp(-dt * 7.5);
      s.px += (s.tPx - s.px) * lp;
      s.py += (s.tPy - s.py) * lp;
      s.hover += (s.tHover - s.hover) * (1 - Math.exp(-dt * 10));

      gpu.render(s.progress, s.yaw, s.pitch, beat, s.px, s.py, s.hover);

      const settled =
        !s.drag && s.progress === 0 && s.target === 0 && s.vel === 0 &&
        Math.abs(s.tPx - s.px) < 0.001 && Math.abs(s.tPy - s.py) < 0.001 && Math.abs(s.tHover - s.hover) < 0.002;
      if (!settled) rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!rafId && !document.hidden) {
        lastT = performance.now() * 0.001;
        rafId = requestAnimationFrame(tick);
      }
    };
    wakeRef.current = wake;

    const resize = () => {
      gpu.resize(Math.max(1, el.clientWidth), Math.max(1, el.clientHeight));
      wake();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const onVis = () => { if (!document.hidden) wake(); };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVis);
      ro.disconnect();
      audio.dispose();
      audioRef.current = null;
      gpu.dispose();
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className={`disco-stage ${checked ? 'is-on' : 'is-off'}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        audioRef.current?.unlock();
        e.currentTarget.setPointerCapture(e.pointerId);
        const s = st.current;
        s.drag = true;
        s.moved = false;
        s.startX = e.clientX;
        s.startP = s.progress;
        s.vel = 0;
        wakeRef.current();
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const s = st.current;
        s.tPx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        s.tPy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        if (s.drag) {
          const dx = e.clientX - s.startX;
          if (Math.abs(dx) > 5) s.moved = true;
          if (s.moved) s.progress = Math.max(0, Math.min(1, s.startP + dx / Math.max(120, Math.min(r.width * 0.42, r.height * 0.56))));
        }
        wakeRef.current();
      }}
      onPointerUp={(e) => {
        const s = st.current;
        if (!s.drag) return;
        s.drag = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        commit(s.moved ? s.progress >= 0.5 : s.target < 0.5);
      }}
      onPointerCancel={() => { st.current.drag = false; }}
      onPointerEnter={() => { st.current.tHover = 1; wakeRef.current(); }}
      onPointerLeave={() => { st.current.tHover = st.current.tPx = st.current.tPy = 0; wakeRef.current(); }}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={checked ? 'Disco On' : 'Disco Off'}
        className="disco-a11y-switch"
        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); commit(!checked); } }}
        onClick={(e) => { if (e.detail === 0) commit(!checked); }}
      />
    </div>
  );
};
