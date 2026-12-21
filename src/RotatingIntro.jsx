import React, { useEffect, useState } from 'react';

const introductions = [
  {
    title: 'Your network traffic says more than you think.',
    detail: 'I study its patterns to identify VPNs and protocol fingerprints.',
  },
  {
    title: 'Behind every connection, a pattern waiting to be found.',
    detail: 'I use network measurement to uncover those fingerprints.',
  },
  {
    title: 'A hidden connection can still leave clues.',
    detail: 'I investigate how VPN traffic stands out across protocols and providers.',
  },
  {
    title: 'Different protocols. Distinctive fingerprints.',
    detail: 'I build and evaluate systems that detect those patterns in network traffic.',
  },
];

export default function RotatingIntro({ minimal = false }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [interacting, setInteracting] = useState(false);
  const [visible, setVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!playing || interacting || !visible) return;
    const timer = setTimeout(() => setActive(current => (current + 1) % introductions.length), 3000 + Math.random() * 2000);
    return () => clearTimeout(timer);
  }, [active, playing, interacting, visible]);

  return <div className={`rotating-intro${minimal ? ' is-minimal' : ''}`} role="region" aria-roledescription="carousel" aria-label="Research introduction. Hover or focus to pause; press Space to toggle rotation." tabIndex={0} onKeyDown={event => { if (event.key === ' ') { event.preventDefault(); setPlaying(current => !current); } }}
    onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
    onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="intro-frames" aria-live="off">
      {introductions.map((intro, index) => <div key={intro.title} className={`intro-frame ${active === index ? 'is-active' : ''}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${introductions.length}`} aria-hidden={active !== index}>
        <p className="rotating-title">{intro.title}</p>{!minimal && <p className="rotating-detail">{intro.detail}</p>}
      </div>)}
    </div>
  </div>;
}
