import React from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, interpolate, staticFile} from 'remotion';
import {noise2D} from '@remotion/noise';

/**
 * Closing screen, identical to "The Crack - FINAL v3" (vertical/2026-12-08/The Crack/5 build/remotion/src/EndCard.tsx),
 * user 2026-12-08: "End the video with a closing screen like … The Crack - FINAL v3".
 * Dark teal plate with a drifting cyan grid, two cyan rules drawing in at y 560 / 1258, END OF PAGE, @therollupco,
 * three payoff numbers (each in its own colour), THE ROLLUP · MARKETS DESK. Barlow Condensed ExtraBold.
 * Starts 0.4 s after the last word, holds END_HOLD (2.5 s); whoosh-clean 0.12 s before it at 0.4.
 */
export const END_HOLD = 2.5;
export const E = {cyan: '#3FE0FF', red: '#FF4D5E', amber: '#FFB020', grey: '#8A93A6', white: '#FFFFFF'};
export type Recap = {label: string; value: string; sub: string; col: string}[];

const NUM = 'Barlow Condensed';
const fontHandle = typeof document !== 'undefined' ? delayRender('end-card font') : 0;
if (typeof document !== 'undefined') {
  new FontFace(NUM, `url(${staticFile('fonts/BarlowCondensed-ExtraBold.ttf')})`, {weight: '800'}).load()
    .then((f) => { (document as any).fonts.add(f); continueRender(fontHandle); });
}
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const caps = (size: number, alpha: number): React.CSSProperties => ({
  fontFamily: NUM, fontWeight: 800, fontSize: size, letterSpacing: '0.18em', textTransform: 'uppercase', color: `rgba(255,255,255,${alpha})`,
});

export const EndCard: React.FC<{t: number; from: number; recap: Recap; footer?: string}> = ({t, from, recap, footer = 'THE ROLLUP · MARKETS DESK'}) => {
  const f = (t - from) * 30;
  if (f < 0) return null;
  const lin = (a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
  const ramp = (a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const k = ramp(0, 16);
  // never frozen: the handle breathes, the rules shimmer, the grid drifts for the whole hold
  const breathe = 1 + 0.012 * Math.sin(f / 9);
  const drift = (t * 6) % 120;
  const Rule = ({y, at}: {y: number; at: number}) => (
    <div style={{position: 'absolute', left: 60, top: y, width: 960 * ramp(at, at + 16), height: 2.5, background: E.cyan, opacity: 0.45 + 0.15 * Math.sin(f / 7), boxShadow: `0 0 18px ${E.cyan}88`}} />
  );
  return (
    <AbsoluteFill style={{opacity: lin(0, 6)}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 110% 80% at 50% 45%, #0B2A36 0%, #061219 55%, #020608 100%)'}} />
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${E.cyan}12 1px, transparent 1px), linear-gradient(90deg, ${E.cyan}12 1px, transparent 1px)`, backgroundSize: '120px 120px', backgroundPosition: `${drift}px ${drift}px`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 90% at 50% 50%, transparent 45%, rgba(0,0,0,0.7) 100%)'}} />
      <Rule y={560} at={0} />
      <Rule y={1258} at={6} />
      <div style={{position: 'absolute', left: 60, top: 612, width: 960, textAlign: 'center', opacity: lin(0, 10)}}>
        <div style={{...caps(40, 0.6), letterSpacing: '0.34em'}}>END OF PAGE</div>
        <div style={{marginTop: 30, fontFamily: NUM, fontWeight: 800, fontSize: 150, lineHeight: 0.9, letterSpacing: '-0.01em', color: E.white, textShadow: `0 0 ${30 + 10 * noise2D('end', f / 40, 0)}px ${E.cyan}55`, transform: `scale(${(0.96 + 0.04 * k) * breathe})`}}>@therollupco</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 880, width: 960, display: 'flex', justifyContent: 'space-between', opacity: lin(10, 22)}}>
        {recap.map((r, i) => (
          <div key={r.label} style={{width: 320, transform: `translateY(${(1 - ramp(10 + i * 3, 24 + i * 3)) * 24}px)`}}>
            <div style={{...caps(36, 0.6), letterSpacing: '0.08em', whiteSpace: 'nowrap'}}>{r.label}</div>
            <div style={{fontFamily: NUM, fontWeight: 800, fontSize: 84, lineHeight: 1, color: r.col, marginTop: 8, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 24px ${r.col}55`}}>{r.value}</div>
            <div style={{...caps(36, 0.45), letterSpacing: '0.06em', marginTop: 6, color: E.grey, whiteSpace: 'nowrap'}}>{r.sub}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 60, top: 1130, width: 960, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: lin(18, 30)}}>
        <div style={{width: 46, height: 3, background: E.cyan}} />
        <div style={{...caps(40, 0.85), letterSpacing: '0.2em'}}>{footer}</div>
        <div style={{width: 46, height: 3, background: E.cyan}} />
      </div>
    </AbsoluteFill>
  );
};
