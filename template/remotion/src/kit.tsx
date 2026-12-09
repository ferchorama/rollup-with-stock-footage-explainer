import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, continueRender, delayRender} from 'remotion';
import {WORDS} from './words';
import {EndCard, Recap} from './EndCard';
export {E, END_HOLD} from './EndCard';
export type {Recap} from './EndCard';

/**
 * Style A kit (rollup-with-stock-footage-explainer), phone-size revision (user 2026-12-08 on 481 Secrets v2):
 * captions 76-84 px bold, every text >= 40 px, graphics fill the frame, no music bed, no graphic repeats.
 * Film-agnostic; a film only writes src/Film.tsx (setAccent, T, SCENES, RECAP, SFX).
 */
export const DARK = '#090909', LIGHT = '#E6E6E6', PAPER = '#FBFBF8', INK = '#111111', GREY = '#6E6E6E', BLUE = '#1D9BF0';
/** The film's single accent (481 Secrets: lawsuit red). Never yellow. Set per film with setAccent() before scenes render. */
export let ACC = '#E5484D';
export const setAccent = (hex: string) => { ACC = hex; };
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const r = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: ease});
export const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
export const at = (word: string, from = 0) => {
  const w = WORDS.find((x) => x.s >= from - 0.01 && norm(x.w) === norm(word));
  if (!w) throw new Error(`word ${word} after ${from}`);
  return w.s;
};
export const INTER = 'Inter, sans-serif';
export const pop = (t: number, a: number) => ({opacity: r(t, a - 0.05, a + 0.2), transform: `translateY(${(1 - r(t, a - 0.05, a + 0.3)) * 30}px)`});


/* ---------------- fonts ---------------- */
const fontHandle = typeof document !== 'undefined' ? delayRender('fonts') : 0;
if (typeof document !== 'undefined') {
  Promise.all([400, 500, 600, 700].map((w) => {
    const file = {400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold'}[w];
    const ff = new FontFace('Inter', `url(${staticFile(`fonts/Inter-${file}.ttf`)})`, {weight: String(w)});
    return ff.load().then((f) => (document as any).fonts.add(f));
  })).then(() => continueRender(fontHandle));
}


export type Bg = 'dark' | 'light' | 'stock' | 'black';
export type Cap = 'word' | 'build' | 'none';
export type Scene = {from: number; bg: Bg; cap: Cap; capY?: number; photo?: string; draw: (t: number) => React.ReactNode};


/* ---------------- primitives ---------------- */
export const Chip: React.FC<{icon?: React.ReactNode; label: string; sub?: string; y?: number; t: number; a: number; dark?: boolean}> = ({icon, label, sub, y = 700, t, a, dark = true}) => {
  const k = r(t, a, a + 0.35);
  return (
    // opacity goes on the glass itself, never on its parent: a parent with opacity < 1 becomes the backdrop root and the
    // blur shows the backdrop UNblurred until the fade ends (user 2026-12-09: "a small delay in the blur effect")
    <div style={{position: 'absolute', left: 50, right: 50, top: y, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - k) * 24}px)`}}>
      <div style={{opacity: k, display: 'flex', alignItems: 'center', gap: 26, padding: '30px 42px', borderRadius: 34, maxWidth: 980, background: dark ? 'rgba(30,30,30,0.62)' : 'rgba(255,255,255,0.85)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: '0 14px 50px rgba(0,0,0,0.3)', border: dark ? '1.5px solid rgba(255,255,255,0.12)' : '1.5px solid rgba(0,0,0,0.06)'}}>
        {icon}
        <div style={{fontFamily: INTER}}>
          <div style={{fontSize: 56, fontWeight: 600, color: dark ? '#fff' : INK, letterSpacing: '-0.015em', lineHeight: 1.1}}>{label}</div>
          {sub && <div style={{fontSize: 42, fontWeight: 500, color: dark ? 'rgba(255,255,255,0.75)' : GREY, marginTop: 8, lineHeight: 1.2}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

export const Stock: React.FC<{src: string; t: number; a: number; b: number; zoom?: [number, number]; pan?: number}> = ({src, t, a, b, zoom = [1.0, 1.08], pan = 0}) => {
  const p = interpolate(t, [a, b], [0, 1], clamp);
  const sc = zoom[0] + (zoom[1] - zoom[0]) * p;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <Sequence from={Math.round(a * 30)} layout="none">
        <OffthreadVideo src={staticFile(`stock/${src}.mp4`)} muted style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${sc}) translateX(${pan * p * 30}px)`}} />
      </Sequence>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0.6) 78%, rgba(0,0,0,0.3) 100%)'}} />
    </AbsoluteFill>
  );
};

/** A stamped paper document (481 Secrets' hook). Use once per film at most: no graphic repeats. */
export const Doc: React.FC<{x?: number; y: number; scale?: number; rot?: number; stamp?: number; title?: string; label?: string}> = ({x = 0, y, scale = 1, rot = 0, stamp = 1, title = 'INTERNAL', label = 'CONFIDENTIAL'}) => (
  <div style={{position: 'absolute', left: 540 - 270 + x, top: y, width: 540, height: 700, transform: `scale(${scale}) rotate(${rot}deg)`, background: PAPER, borderRadius: 10, boxShadow: '0 30px 60px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.08)', padding: '44px 46px', fontFamily: INTER}}>
    <div style={{fontSize: 30, fontWeight: 700, letterSpacing: '0.08em', color: '#8d8d88'}}>{title}</div>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
      <div key={i} style={{height: 14, borderRadius: 7, background: '#E4E4DF', marginTop: i === 0 ? 34 : 24, width: `${[92, 80, 86, 60, 90, 74, 88, 66, 84, 70][i]}%`}} />
    ))}
    <div style={{position: 'absolute', left: 70, top: 300, transform: `rotate(-9deg) scale(${0.8 + 0.2 * stamp})`, opacity: stamp, border: `7px solid ${ACC}`, borderRadius: 10, padding: '6px 22px', color: ACC, fontWeight: 700, fontSize: 60, letterSpacing: '0.06em', whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);

/** A real photo of what is being said, behind a dark beat. Only the photo moves (1.04 -> 1.14 + 30 px drift); content stays still. */
export const Photo: React.FC<{file: string; t: number; a: number; b: number}> = ({file, t, a, b}) => {
  const p = interpolate(t, [a, b], [0, 1], clamp);
  const drift = (t * 6) % 120;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <img src={staticFile(file)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + 0.1 * p}) translateX(${-15 + 30 * p}px)`, filter: 'blur(2px)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.4) 22%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.64) 100%)'}} />
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)', backgroundSize: '120px 120px', backgroundPosition: `${drift}px ${drift}px`}} />
    </AbsoluteFill>
  );
};

/** A company's OFFICIAL logo file (public/img/logos/<file>, downloaded from the company's own site; see SKILL.md).
 *  plate: white disc behind marks with cut-outs (Tether's diamond); false for logos that are already a badge (Ethena). */
export const LogoBadge: React.FC<{file: string; size: number; plate?: boolean; style?: React.CSSProperties}> = ({file, size, plate = false, style}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, overflow: 'hidden', flexShrink: 0, background: plate ? '#fff' : 'transparent', boxShadow: '0 12px 34px rgba(0,0,0,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...style}}>
    <img src={staticFile(`img/logos/${file}`)} style={plate ? {width: '64%', height: '64%', objectFit: 'contain', marginTop: '4%'} : {width: '100%', height: '100%', objectFit: 'contain'}} />
  </div>
);

export const Big: React.FC<{children: React.ReactNode; size: number; color?: string; weight?: number; style?: React.CSSProperties}> = ({children, size, color = '#fff', weight = 700, style}) => (
  <div style={{fontFamily: INTER, fontWeight: weight, fontSize: size, color, letterSpacing: '-0.035em', lineHeight: 1.02, ...style}}>{children}</div>
);

/* ---------------- captions (phone-size) ---------------- */
export const Captions: React.FC<{t: number; scene: Scene; sceneEnd: number; endFrom: number}> = ({t, scene, sceneEnd, endFrom}) => {
  if (scene.cap === 'none' || t >= endFrom) return null;
  const inScene = WORDS.filter((w) => w.s >= scene.from - 0.05 && w.s < sceneEnd - 0.05);
  const cur = inScene.filter((w) => w.s <= t + 0.02);
  if (!cur.length) return null;
  const light = scene.bg === 'light';
  if (scene.cap === 'word') {
    const w = cur[cur.length - 1];
    return <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontFamily: INTER, fontWeight: 700, fontSize: 84, letterSpacing: '-0.02em', color: light ? INK : '#fff'}}>{w.w.replace(/["]/g, '')}</div>;
  }
  let start = 0;
  cur.forEach((w, i) => { if (i < cur.length - 1 && /[.?!,]$/.test(w.w)) start = i + 1; });
  const words = cur.slice(start).map((w) => w.w).join(' ');
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: scene.capY ?? 1180, textAlign: 'center', fontFamily: INTER, fontWeight: 700, fontSize: 76, lineHeight: 1.12, letterSpacing: '-0.02em', color: light ? INK : '#fff', textShadow: scene.bg === 'stock' ? '0 3px 24px rgba(0,0,0,0.7)' : 'none'}}>{words}</div>
  );
};


/** One film = hard-cut scenes + captions + the Rollup closing screen + voice and a few accents (no music bed). */
export type Sfx = {t: number; src: string; v: number}[];
/** recap: pass one only if the user asks for the Rollup closing screen; Style A ends on the CTA scene (user 2026-12-08). */
export const FilmShell: React.FC<{scenes: Scene[]; endFrom: number; recap?: Recap; sfx: Sfx}> = ({scenes, endFrom, recap, sfx}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  let i = 0;
  while (i < scenes.length - 1 && t >= scenes[i + 1].from) i++;
  const scene = scenes[i];
  const sceneEnd = i < scenes.length - 1 ? scenes[i + 1].from : endFrom;
  const bg = {dark: DARK, light: LIGHT, stock: '#000', black: DARK}[scene.bg];
  return (
    <AbsoluteFill style={{background: bg}}>
      {scene.photo && <Photo file={scene.photo} t={t} a={scene.from} b={sceneEnd} />}
      {scene.bg === 'stock' || i === 0 || scene.photo ? scene.draw(t) : (
        // graphics never sit still: a slow 3% push-in across each graphic scene
        <AbsoluteFill style={{transform: `scale(${1 + 0.03 * Math.min(1, (t - scene.from) / Math.max(0.5, sceneEnd - scene.from))})`}}>{scene.draw(t)}</AbsoluteFill>
      )}
      <Captions t={t} scene={scene} sceneEnd={sceneEnd} endFrom={endFrom} />
      {recap && <EndCard t={t} from={endFrom} recap={recap} />}
      <Audio src={staticFile('vo.mp3')} />
      {sfx.map((s, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(s.t * 30))} layout="none">
          <Audio src={staticFile(`sfx/${s.src}.wav`)} volume={s.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
