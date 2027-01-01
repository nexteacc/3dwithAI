import React, { useEffect, useId, useRef, useState } from 'react';

interface LiquidGlassSurfaceProps {
  darkMode: boolean;
  radius?: number;
  scale?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Generates a compact 0.5x Snell's-law rounded-rect lens displacement map (4x faster build,
 * smoother bilinear optical refraction, single lean 3-primitive SVG filter!).
 */
function buildLensMap(wPx: number, hPx: number, radiusPx: number): string {
  const w = Math.max(28, Math.round(wPx * 0.5));
  const h = Math.max(20, Math.round(hPx * 0.5));
  const r = Math.min(radiusPx * 0.5, w * 0.5, h * 0.5);
  const bezel = Math.min(9, r * 0.74);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const hw = w * 0.5;
  const hh = h * 0.5;
  const iw = Math.max(0, hw - r);
  const ih = Math.max(0, hh - r);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const qx = Math.abs(px) - iw;
      const qy = Math.abs(py) - ih;
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const ol = Math.hypot(ox, oy);
      const dist = r - (ol + Math.min(Math.max(qx, qy), 0));

      let dx = 0;
      let dy = 0;
      if (dist > 0 && dist < bezel) {
        const nx = ol > 0.001 ? (ox / ol) * (px < 0 ? -1 : 1) : qx > qy ? (px < 0 ? -1 : 1) : 0;
        const ny = ol > 0.001 ? (oy / ol) * (py < 0 ? -1 : 1) : qx > qy ? 0 : py < 0 ? -1 : 1;
        const inv = 1 - dist / bezel;
        const slope = Math.pow(inv, 2.2) * (1 - 0.14 * inv);
        dx = -nx * slope;
        dy = -ny * slope;
      }

      const i = (y * w + x) * 4;
      img.data[i] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      img.data[i + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  darkMode,
  radius = 999,
  scale = 22,
  className = '',
  children,
}) => {
  const filterId = `lg-${useId().replace(/:/g, '')}`;
  const ref = useRef<HTMLDivElement | null>(null);
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      const w = Math.round(width);
      const h = Math.round(height);
      if (w >= 40 && h >= 28) setMap({ url: buildLensMap(w, h, radius), w, h });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius]);

  return (
    <>
      {map && (
        <svg className="lg-svg" aria-hidden="true" width="0" height="0">
          <defs>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} result="m" preserveAspectRatio="none" />
              <feDisplacementMap in="SourceGraphic" in2="m" scale={scale} xChannelSelector="R" yChannelSelector="G" result="d" />
              <feGaussianBlur in="d" stdDeviation="0.5" />
            </filter>
          </defs>
        </svg>
      )}
      <div
        ref={ref}
        className={`lg-surface ${darkMode ? 'is-dark' : 'is-light'} ${className}`}
        style={
          {
            borderRadius: radius >= 999 ? '999px' : `${radius}px`,
            ...(map ? { '--lg-filter': `url(#${filterId})` } : {}),
          } as React.CSSProperties
        }
      >
        <div className="lg-refract" aria-hidden="true" />
        <div className="lg-rim" aria-hidden="true" />
        <div className="lg-inner">{children}</div>
      </div>
    </>
  );
};
