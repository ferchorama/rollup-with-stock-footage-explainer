import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile} from 'remotion';
import {Cpu, Battery, Camera, Smartphone, Watch, Speaker, Headphones, Monitor, Tablet, Keyboard, Mic, Glasses, FileText, Laptop, Scale, UserPlus, FileWarning, Handshake, PencilRuler, PenTool, Gavel, ArrowLeftRight, Package, Briefcase, BriefcaseBusiness, Presentation, Rocket, Hourglass, ShieldX, UserCheck, FolderLock} from 'lucide-react';
import {WORDS, SPEECH_END} from './words';
import {ACC, BLUE, DARK, GREY, INK, INTER, PAPER, Big, Chip, Doc, E, END_HOLD, FilmShell, Recap, Scene, Sfx, Stock, at, clamp, ease, norm, pop, r, setAccent} from './kit';

/**
 * WORKED EXAMPLE: "481 Secrets" v5 (Apple v. OpenAI, 2026-12-08). A new film replaces setAccent, T, SCENES, RECAP, SFX.
 * Every scene starts on a spoken word and uses a device no other scene uses. Dark/black scenes carry `photo`:
 * a real photo of the spoken words (scripts/photo_fetch.py). Icons: Lucide only, each once per film.
 */
setAccent('#E5484D');
// no closing screen (user 2026-12-08): the film ends on the Follow -> Following CTA, 0.6 s after the last word
export const END_FROM = SPEECH_END + 0.6;
export const TOTAL = +END_FROM.toFixed(2);

/** Tang Tan's photo: put a licensed file at public/img/tang-tan.jpg and set this to 'img/tang-tan.jpg'. null = initials. */
const TANG_PHOTO: string | null = null;

const T = {
  not: at('Not'), court: at('A', 5), tang: at('It', 8), longtime: at('A', 9.7), now: at('now'), says2: at('Apple', 13.8),
  moved: at('moved'), tens: at('tens'), personal: at('personal'), and: at('and', 19.2), hid: at('hid'), then: at('Then'), hiring: at('hiring'),
  apple3: at('Apple', 23), bring: at('bring'), for_: at('For'), it2: at('It', 28.7), iphone: at('iPhone'), watch: at('Watch'), slides: at('slides'),
  why: at('Why'), because: at('Because'), it3: at('It', 38), billions: at('billions'), io: at('io'), jony: at('Jony'),
  inJuly: at('In', 43), now2: at('Now', 45), n481: at('481', 45), tip: at('"the', 47.4), openai5: at('OpenAI', 49.2), denies: at('denies'),
  and5: at('and', 51), accusing: at('accusing'), nothing: at('Nothing'), proven: at('proven'), so: at('So'), whose: at('Whose'),
  follow: at('Follow'),
};
const onset = (w: string, from: number) => at(w, from);

/* ---------------- scenes (each one a different device) ---------------- */
const SCENES: Scene[] = [
  // HOOK: the original single clip (hand flipping through files), full screen, one slow push, headline over it
  {from: 0, bg: 'black', cap: 'none', draw: (t) => (
    <>
      <OffthreadVideo src={staticFile('stock/hook.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1 + 0.06 * Math.min(1, t / 1.6)})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 32%, rgba(0,0,0,0) 55%)'}} />
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, textAlign: 'center', fontFamily: INTER, fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#fff', textShadow: '0 4px 30px rgba(0,0,0,0.6)'}}>
        Apple says OpenAI stole <span style={{color: ACC}}>481</span> of its secrets
      </div>
    </>
  )},
  // 481: the document stack (the only document scene) + the number
  {from: 1.6, bg: 'light', cap: 'none', draw: (t) => {
    const k = interpolate(t, [1.78, 3.1], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
    return (
      <>
        {[3, 2, 1, 0].map((i) => <Doc key={i} title="APPLE · INTERNAL" y={360 + i * 16} x={i * 20 - 30} rot={i * 2.4 - 3} scale={1.22} stamp={i === 0 ? r(t, 2.2, 2.5) : 0} />)}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center'}}>
          <Big size={330} color={ACC} style={{fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.05em'}}>{Math.round(481 * k)}</Big>
          <Big size={56} color={INK} weight={600} style={{marginTop: 10, letterSpacing: '-0.01em'}}>trade secrets, Apple alleges</Big>
        </div>
      </>
    );
  }},
  // "Not a rumor." — RUMOR struck through
  {from: T.not, bg: 'black', cap: 'none', photo: 'img/rumor.jpg', draw: (t) => (
    <div style={{position: 'absolute', left: 70, right: 70, top: 640, textAlign: 'center'}}>
      <Big size={150}>Not a</Big>
      <div style={{position: 'relative', display: 'inline-block', marginTop: 10}}>
        <Big size={230} color="rgba(255,255,255,0.9)" style={{opacity: r(t, T.not + 0.2, T.not + 0.35)}}>rumor.</Big>
        <div style={{position: 'absolute', left: -20, top: '52%', height: 22, width: `${(100 + 8) * r(t, T.not + 0.5, T.not + 0.75)}%`, background: ACC, borderRadius: 11}} />
      </div>
    </div>
  )},
  {from: T.court, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="court" t={t} a={T.court} b={T.tang} />
      <Chip t={t} a={T.court + 0.4} icon={<Scale size={76} color="#fff" strokeWidth={1.6} />} label="Amended complaint" sub="filed Nov 30 · federal court, San Jose" />
    </>
  )},
  // Tang Tan: big profile + career track (Apple -> OpenAI)
  {from: T.tang, bg: 'light', cap: 'word', draw: (t) => {
    const moved = r(t, T.now, T.now + 0.5);
    const Row = ({y, org, role, a, dim, Icon}: {y: number; org: string; role: string; a: number; dim?: number; Icon: typeof Briefcase}) => (
      <div style={{position: 'absolute', left: 60, right: 60, top: y, height: 230, background: PAPER, borderRadius: 34, boxShadow: '0 16px 40px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: 40, padding: '0 56px', ...pop(t, a), opacity: r(t, a - 0.05, a + 0.2) * (1 - 0.55 * (dim ?? 0))}}>
        <Icon size={120} color={INK} strokeWidth={1.4} />
        <div><Big size={80} color={INK}>{org}</Big>
        <Big size={48} color={GREY} weight={500} style={{marginTop: 10, letterSpacing: '-0.01em'}}>{role}</Big></div>
      </div>
    );
    return (
      <>
        <div style={{position: 'absolute', left: 60, right: 60, top: 400, display: 'flex', alignItems: 'center', gap: 40, ...pop(t, T.tang + 0.6)}}>
          <div style={{width: 240, height: 240, borderRadius: 120, background: '#CFCFCA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden'}}>{TANG_PHOTO ? <img src={staticFile(TANG_PHOTO)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)'}} /> : <Big size={96} color="#55554f">TT</Big>}</div>
          <div><Big size={118} color={INK}>Tang Tan</Big><Big size={46} color={GREY} weight={500} style={{marginTop: 12, letterSpacing: '-0.01em'}}>named in Apple's complaint</Big></div>
        </div>
        <Row y={780} org="Apple" role="Longtime design executive" a={T.longtime} dim={moved} Icon={Briefcase} />
        <div style={{position: 'absolute', left: 528, top: 1010, width: 24, height: 210 * moved, background: ACC, borderRadius: 12}} />
        <div style={{position: 'absolute', left: 506, top: 1190, width: 0, height: 0, borderLeft: '34px solid transparent', borderRight: '34px solid transparent', borderTop: `40px solid ${ACC}`, opacity: moved}} />
        <Row y={1240} org="OpenAI" role="Runs hardware" a={T.now} Icon={BriefcaseBusiness} />
      </>
    );
  }},
  {from: T.says2, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="laptop" t={t} a={T.says2} b={T.moved} zoom={[1.04, 1.12]} />
      <Chip t={t} a={T.says2 + 0.3} icon={<FileWarning size={76} color={"#fff"} strokeWidth={1.6} />} label="Apple's complaint" sub="an allegation, not a finding" />
    </>
  )},
  // files fly from the work Mac to a personal computer
  {from: T.moved, bg: 'dark', cap: 'word', photo: 'img/office.jpg', draw: (t) => {
    const flow = (t - T.tens) * 2.4;
    return (
      <>
        <div style={{position: 'absolute', left: 40, top: 560, width: 440, textAlign: 'center', ...pop(t, T.moved)}}>
          <Laptop size={360} color="#fff" strokeWidth={1.1} />
          <Big size={50} color="rgba(255,255,255,0.8)" weight={600} style={{letterSpacing: '-0.01em'}}>work Mac</Big>
        </div>
        <div style={{position: 'absolute', right: 40, top: 560, width: 440, textAlign: 'center', ...pop(t, T.personal)}}>
          <Laptop size={360} color={ACC} strokeWidth={1.1} />
          <Big size={50} color="rgba(255,255,255,0.8)" weight={600} style={{letterSpacing: '-0.01em'}}>personal computer</Big>
        </div>
        {t > T.tens && Array.from({length: 18}, (_, i) => {
          if (flow - i * 0.3 < 0) return null;
          const u = ((flow - i * 0.3) % 1 + 1) % 1;
          const x = 260 + u * 560, y = 760 - Math.sin(u * Math.PI) * 240;
          return <div key={i} style={{position: 'absolute', left: x - 45, top: y - 50, opacity: Math.sin(u * Math.PI)}}><FileText size={90} color="#fff" strokeWidth={1.4} /></div>;
        })}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1130, textAlign: 'center', ...pop(t, T.tens + 0.3)}}>
          <Big size={170} color={ACC}>tens of</Big>
          <Big size={170} color={ACC}>thousands</Big>
          <Big size={56} color="#fff" weight={600} style={{marginTop: 24, letterSpacing: '-0.01em'}}>of work files, Apple says</Big>
        </div>
      </>
    );
  }},
  // hid the markings: a file list whose CONFIDENTIAL tags get blacked out one by one
  {from: T.and, bg: 'light', cap: 'word', draw: (t) => {
    const rows = ['work_file_0137.key', 'work_file_0482.pdf', 'work_file_1209.pdf', 'work_file_2266.key', 'work_file_3071.pdf', 'work_file_4415.xlsx'];
    return (
      <div style={{position: 'absolute', left: 40, right: 40, top: 400, height: 1250, background: PAPER, borderRadius: 34, boxShadow: '0 30px 70px rgba(0,0,0,0.12)', overflow: 'hidden', ...pop(t, T.and)}}>
        <div style={{height: 110, background: '#ECECE8', display: 'flex', alignItems: 'center', gap: 18, padding: '0 40px'}}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 30, height: 30, borderRadius: 15, background: c}} />)}
          <Big size={44} color={INK} weight={600} style={{marginLeft: 20, letterSpacing: '-0.01em'}}>Personal computer</Big>
        </div>
        {rows.map((name, i) => {
          const hide = r(t, T.hid + i * 0.16, T.hid + i * 0.16 + 0.25);
          return (
            <div key={name} style={{height: 180, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', borderBottom: '2px solid #EAEAE5'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}><FileText size={64} color={INK} strokeWidth={1.4} /><Big size={44} color={INK} weight={500} style={{letterSpacing: '-0.01em'}}>{name}</Big></div>
              <div style={{position: 'relative'}}>
                <div style={{border: `4px solid ${ACC}`, color: ACC, borderRadius: 10, padding: '6px 14px', fontFamily: INTER, fontWeight: 700, fontSize: 34, letterSpacing: '0.04em'}}>CONFIDENTIAL</div>
                <div style={{position: 'absolute', left: -8, top: -8, bottom: -8, width: `calc((100% + 16px) * ${hide})`, background: '#0b0b0b', borderRadius: 6}} />
              </div>
            </div>
          );
        })}
        <Big size={40} color={GREY} weight={500} style={{position: 'absolute', left: 40, bottom: 34, letterSpacing: '0'}}>Illustration of Apple's allegation</Big>
      </div>
    );
  }},
  // "Then the hiring." — a hiring icon over a giant word
  {from: T.then, bg: 'black', cap: 'none', photo: 'img/cv.jpg', draw: (t) => (
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center'}}>
      <div style={{...pop(t, T.then)}}><UserPlus size={300} color={ACC} strokeWidth={1.5} /></div>
      <Big size={110} color="rgba(255,255,255,0.75)" style={{marginTop: 40, ...pop(t, T.then + 0.2)}}>Then the</Big>
      <Big size={240} style={{...pop(t, T.hiring)}}>hiring.</Big>
    </div>
  )},
  {from: T.apple3, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="handshake" t={t} a={T.apple3} b={T.bring} />
      <Chip t={t} a={T.apple3 + 0.4} icon={<Handshake size={76} color={"#fff"} strokeWidth={1.6} />} label="Job interviews at OpenAI" sub="per Apple's complaint" />
    </>
  )},
  {from: T.bring, bg: 'stock', cap: 'build', draw: (t) => <Stock src="parts" t={t} a={T.bring} b={T.for_} zoom={[1.1, 1.0]} />},
  // show and tell: two full-width rows of device tiles sliding opposite ways
  {from: T.for_, bg: 'light', cap: 'word', draw: (t) => {
    const rowA = [Smartphone, Watch, Cpu, Camera, Battery, Speaker];
    const rowB = [Headphones, Monitor, Tablet, Keyboard, Mic, Glasses];
    const p = interpolate(t, [T.for_, T.it2], [0, 1], clamp);
    const step = Math.floor((t - T.for_) / 0.2);
    const Row = ({icons, y, dir, off}: {icons: typeof rowA; y: number; dir: number; off: number}) => (
      <div style={{position: 'absolute', top: y, left: dir > 0 ? -200 + p * 260 : -60 - p * 260, display: 'flex', gap: 36}}>
        {icons.concat(icons).map((I, i) => {
          const on = (i + off) % 6 === step % 6;
          return <div key={i} style={{width: 360, height: 360, borderRadius: 56, background: on ? ACC : PAPER, boxShadow: '0 16px 36px rgba(0,0,0,0.09)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><I size={190} color={on ? '#fff' : INK} strokeWidth={1.3} /></div>;
        })}
      </div>
    );
    return <><Row icons={rowA} y={520} dir={1} off={0} /><Row icons={rowB} y={940} dir={-1} off={3} /><Big size={60} color={INK} weight={600} style={{position: 'absolute', left: 0, right: 0, top: 1400, textAlign: 'center', letterSpacing: '-0.01em', ...pop(t, T.for_ + 0.2)}}>a show and tell</Big></>;
  }},
  // cost data in a slide deck (full-frame slide)
  {from: T.it2, bg: 'light', cap: 'word', draw: (t) => {
    const rows = [['iPhone', T.iphone], ['Apple Watch', T.watch]] as const;
    const tilt = r(t, T.slides, T.slides + 0.5);
    return (
      <>
        <div style={{position: 'absolute', left: 40, right: 40, top: 400, height: 1000, background: PAPER, borderRadius: 34, boxShadow: '0 30px 70px rgba(0,0,0,0.12)', padding: 60, ...pop(t, T.it2 + 0.1), transform: `rotate(${-1.5 * tilt}deg) scale(${1 - 0.04 * tilt})`}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Presentation size={56} color={GREY} strokeWidth={1.6} /><Big size={40} color={GREY} weight={600} style={{letterSpacing: '0.02em'}}>DEVICE DECK</Big></div><Big size={40} color={GREY} weight={600}>12 / 40</Big></div>
          <Big size={92} color={INK} style={{marginTop: 40}}>Cost data</Big>
          {rows.map(([name, a], i) => (
            <div key={name} style={{marginTop: i ? 50 : 70, ...pop(t, a)}}>
              <Big size={64} color={INK} weight={600} style={{letterSpacing: '-0.02em'}}>{name}</Big>
              <div style={{height: 90, borderRadius: 14, background: '#111', marginTop: 16, width: `${100 * r(t, a + 0.1, a + 0.6)}%`}} />
            </div>
          ))}
        </div>
        <Chip t={t} a={T.slides} y={1450} dark={false} label="Apple claims" sub="illustration, not the real slide" />
      </>
    );
  }},
  // "Why would OpenAI want any of that?" — left-aligned stack, word by word
  {from: T.why, bg: 'black', cap: 'none', photo: 'img/servers.jpg', draw: (t) => (
    <div style={{position: 'absolute', left: 80, right: 60, top: 520}}>
      <Big size={160} style={pop(t, T.why)}>Why would</Big>
      <Big size={200} color={ACC} style={{marginTop: 10, ...pop(t, onset('OpenAI', T.why))}}>OpenAI</Big>
      <Big size={160} style={{marginTop: 10, ...pop(t, onset('want', T.why))}}>want any</Big>
      <Big size={160} style={{marginTop: 10, ...pop(t, onset('of', T.why))}}>of that?</Big>
    </div>
  )},
  {from: T.because, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="studio" t={t} a={T.because} b={T.it3} />
      <Chip t={t} a={T.because + 0.3} icon={<PencilRuler size={76} color={"#fff"} strokeWidth={1.6} />} label="OpenAI hardware" sub="no product announced yet" />
    </>
  )},
  // billions for io: a bar that fills the frame
  {from: T.it3, bg: 'dark', cap: 'word', photo: 'img/dollars.jpg', draw: (t) => {
    const h = r(t, T.billions - 0.1, T.billions + 0.8);
    return (
      <>
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', ...pop(t, T.billions)}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}><Rocket size={200} color={ACC} strokeWidth={1.3} /><Big size={250}>$6.5B</Big></div>
          <Big size={48} color="rgba(255,255,255,0.75)" weight={500} style={{marginTop: 14, letterSpacing: '-0.01em'}}>OpenAI buys io · May 2025 (reported)</Big>
        </div>
        <div style={{position: 'absolute', left: 190, right: 190, bottom: 200, height: 900 * h, background: `linear-gradient(180deg, ${ACC}, #7A1F23)`, borderRadius: '30px 30px 0 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 60}}>
          <Big size={220} style={{opacity: r(t, T.io, T.io + 0.25)}}>io</Big>
        </div>
      </>
    );
  }},
  {from: T.jony, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="iphone" t={t} a={T.jony} b={T.inJuly} />
      <Chip t={t} a={T.jony + 0.4} icon={<PenTool size={76} color={"#fff"} strokeWidth={1.6} />} label="Jony Ive" sub="designed the iPhone · co-founded io" />
    </>
  )},
  {from: T.inJuly, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="gavel" t={t} a={T.inJuly} b={T.now2} zoom={[1.0, 1.1]} />
      <Chip t={t} a={T.inJuly + 0.3} icon={<Gavel size={76} color={"#fff"} strokeWidth={1.6} />} label="Apple v. OpenAI" sub="lawsuit filed · July 2026" />
    </>
  )},
  // 481 drawn as a wall of 481 squares filling the screen
  {from: T.now2, bg: 'light', cap: 'word', draw: (t) => {
    const lit = Math.round(481 * interpolate(t, [T.n481, T.n481 + 0.9], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}));
    const COLS = 19;
    return (
      <>
        <div style={{position: 'absolute', left: 27, top: 370, width: 1026, display: 'flex', flexWrap: 'wrap', gap: 4}}>
          {Array.from({length: 481}, (_, i) => <div key={i} style={{width: 50, height: 50, borderRadius: 8, background: i < lit ? ACC : '#D2D2CD'}} />)}
        </div>
        <div style={{position: 'absolute', left: 120, right: 120, top: 760, padding: '40px 0', background: PAPER, borderRadius: 40, textAlign: 'center', boxShadow: '0 30px 80px rgba(0,0,0,0.25)', ...pop(t, T.n481 + 0.7)}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}><FolderLock size={170} color={INK} strokeWidth={1.3} /><Big size={230} color={ACC} style={{letterSpacing: '-0.05em'}}>481</Big></div>
          <Big size={52} color={INK} weight={600} style={{marginTop: 4, letterSpacing: '-0.01em'}}>trade secrets now cited</Big>
        </div>
        {COLS && null}
      </>
    );
  }},
  {from: T.tip, bg: 'stock', cap: 'build', draw: (t) => <Stock src="iceberg" t={t} a={T.tip} b={T.openai5} zoom={[1.08, 1.0]} />},
  // OpenAI denies, then the case title flips: Apple v. OpenAI -> OpenAI v. Apple
  {from: T.openai5, bg: 'dark', cap: 'word', photo: 'img/courtroom.jpg', draw: (t) => {
    const sw = r(t, T.and5 + 0.05, T.and5 + 0.55);
    return (
      <>
        <Big size={52} color="rgba(255,255,255,0.7)" weight={600} style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', letterSpacing: '0.12em'}}>{sw > 0.5 ? 'COUNTERSUIT' : 'THE LAWSUIT'}</Big>
        <Big size={170} style={{position: 'absolute', left: 0, right: 0, top: 560 + 380 * sw, textAlign: 'center', color: sw > 0.5 ? '#fff' : '#fff'}}>Apple</Big>
        <Big size={90} color="rgba(255,255,255,0.55)" style={{position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center'}}>v.</Big>
        <Big size={170} color={sw > 0.5 ? ACC : '#fff'} style={{position: 'absolute', left: 0, right: 0, top: 940 - 380 * sw, textAlign: 'center'}}>OpenAI</Big>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center', opacity: r(t, T.denies, T.denies + 0.2) * (1 - sw)}}>
          <div style={{background: ACC, color: '#fff', borderRadius: 60, padding: '24px 56px', fontFamily: INTER, fontWeight: 700, fontSize: 64, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: 20}}><ShieldX size={72} color="#fff" strokeWidth={2} />OpenAI denies it all</div>
        </div>
      </>
    );
  }},
  {from: T.accusing, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="factory" t={t} a={T.accusing} b={T.nothing} />
      <Chip t={t} a={T.accusing + 0.4} icon={<ArrowLeftRight size={76} color={"#fff"} strokeWidth={1.6} />} label="OpenAI's countersuit" sub={'Apple "coercing and threatening" suppliers'} />
    </>
  )},
  // "Nothing is proven yet." — the case status card: no ruling, pending
  {from: T.nothing, bg: 'black', cap: 'none', photo: 'img/justice.jpg', draw: (t) => (
    <>
      <div style={{position: 'absolute', left: 60, right: 60, top: 400, background: 'rgba(251,251,248,0.96)', borderRadius: 40, padding: '50px 56px', boxShadow: '0 30px 80px rgba(0,0,0,0.5)', ...pop(t, T.nothing)}}>
        <Big size={42} color={GREY} weight={600} style={{letterSpacing: '0.06em'}}>CASE STATUS</Big>
        <Big size={88} color={INK} style={{marginTop: 18}}>Apple v. OpenAI</Big>
        <div style={{height: 3, background: '#E4E4DF', margin: '36px 0'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Big size={58} color={INK} weight={600} style={{letterSpacing: '-0.01em'}}>Ruling</Big>
          <Big size={58} color={GREY} weight={600}>none yet</Big>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 40, background: '#F3E1E2', borderRadius: 24, padding: '22px 30px', ...pop(t, T.proven)}}>
          <Hourglass size={72} color={ACC} strokeWidth={1.8} style={{transform: `rotate(${180 * r(t, T.proven, T.proven + 0.6)}deg)`}} />
          <Big size={58} color={ACC} weight={700} style={{letterSpacing: '-0.01em'}}>Pending</Big>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center'}}>
        <Big size={130} style={pop(t, T.nothing + 0.1)}>Nothing is</Big>
        <Big size={130} color={ACC} style={pop(t, T.proven)}>proven yet.</Big>
      </div>
    </>
  )},
  {from: T.so, bg: 'stock', cap: 'build', draw: (t) => (
    <>
      <Stock src="ships" t={t} a={T.so} b={T.whose} zoom={[1.0, 1.06]} pan={-1} />
      <Chip t={t} a={T.so + 0.6} icon={<Package size={76} color={"#fff"} strokeWidth={1.6} />} label="OpenAI device" sub="ship date not announced" />
    </>
  )},
  // the closing question, centred, with a giant red question mark behind it
  {from: T.whose, bg: 'black', cap: 'none', photo: 'img/bulb.jpg', draw: (t) => (
    <>
      <Big size={1100} color={ACC} style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', opacity: 0.22 * r(t, T.whose, T.whose + 0.6)}}>?</Big>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center'}}>
        <Big size={190} style={pop(t, T.whose)}>Whose</Big>
        <Big size={190} style={pop(t, onset('idea', T.whose))}>idea</Big>
        <Big size={190} style={pop(t, onset('was', T.whose))}>was it?</Big>
      </div>
    </>
  )},
  // CTA: Follow button flips to Following
  {from: T.follow, bg: 'light', cap: 'build', capY: 1330, draw: (t) => {
    const flip = r(t, T.follow + 0.55, T.follow + 0.8);
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: INTER}}>
        <img src={staticFile('img/therollupco.jpg')} style={{width: 300, height: 300, borderRadius: 150, objectFit: 'cover', display: 'block', margin: '0 auto', boxShadow: '0 16px 40px rgba(0,0,0,0.15)'}} />
        <Big size={110} color={INK} style={{marginTop: 36}}>The Rollup</Big>
        <Big size={54} color={GREY} weight={500} style={{marginTop: 8, letterSpacing: '-0.01em'}}>@therollupco</Big>
        <div style={{display: 'inline-block', marginTop: 44, padding: '30px 110px', borderRadius: 28, background: flip > 0.5 ? '#D2D2CD' : BLUE, color: flip > 0.5 ? INK : '#fff', fontSize: 64, fontWeight: 700, transform: `scale(${1 - 0.06 * Math.sin(flip * Math.PI)})`}}>{flip > 0.5 ? <span style={{display: 'inline-flex', alignItems: 'center', gap: 18}}><UserCheck size={64} color={INK} strokeWidth={2} />Following</span> : 'Follow'}</div>
      </div>
    );
  }},
];

/* ---------------- end card: The Crack v3 closing screen ---------------- */
const RECAP: Recap = [
  {label: 'TRADE SECRETS', value: '481', sub: 'APPLE ALLEGES', col: E.red},
  {label: 'LAWSUITS', value: '2', sub: 'SUIT + COUNTER', col: E.cyan},
  {label: 'DEVICES', value: '0', sub: 'SHIPPED SO FAR', col: E.amber},
];

/* ---------------- sound: voice + accents only (no music bed, user 2026-12-08) ---------------- */
const SFX: Sfx = [
  {t: 1.55, src: 'whoosh_a', v: 0.35},
  {t: T.court - 0.15, src: 'whoosh_b', v: 0.3},
  {t: 3.1, src: 'tick_glass', v: 0.35},
  {t: T.hid + 0.05, src: 'stamp', v: 0.3},
  {t: T.then - 0.15, src: 'whoosh_a', v: 0.3},
  {t: T.why - 0.15, src: 'whoosh_b', v: 0.3},
  {t: T.n481 + 0.9, src: 'tick_glass', v: 0.35},
  {t: T.follow + 0.6, src: 'click', v: 0.45},
];

export const Film: React.FC = () => <FilmShell scenes={SCENES} endFrom={END_FROM} sfx={SFX} />;
