import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { portraits, thumb, audio } from "./config";
import { Reveal, rustle } from "./ui";

export function MagazineCover() {
  return (
    <section id="cover" className="relative flex min-h-[100svh] flex-col overflow-hidden p-6 text-ivory">
      <motion.img src={portraits.cover} alt="Rose on the cover" className="absolute inset-0 h-full w-full object-cover" animate={{ scale: [1, 1.07] }} transition={{ duration: 18, repeat: Infinity, repeatType: "reverse" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
      <Reveal className="relative text-center">
        <p className="text-xs">DIGITAL GIFT PRESENTS</p>
        <h2 className="font-head text-[clamp(3.5rem,17vw,11rem)] leading-[.85]">THE ROSE<br />EDITION</h2>
        <p className="font-title text-3xl italic">Beyond the Dance</p>
      </Reveal>
      <Reveal d={0.5} className="relative mt-auto max-w-md space-y-3">
        <p className="font-title text-2xl leading-tight">“More than a dancer. More than a moment. A woman becoming everything she dreams of.”</p>
        <p className="text-sm">Featuring Reycakimdoll<br />December 22, 2026<br />Birthday Special • Vol. 01<br />One of One</p>
        <p className="font-title text-base italic">A celebration of the woman, the artist, and the journey.</p>
        <a href="#letter" className="btn inline-block">Discover Your Story →</a>
      </Reveal>
    </section>
  );
}

const letter = `Dear Rose,

I may be a little late, but celebrating someone as special as you could never be out of season.

Happy belated birthday!

I hope this new chapter of your life brings you genuine happiness, good health, peace of mind, beautiful opportunities, and countless reasons to smile.

Beyond the beautiful photographs and the incredible talent, there is a woman with dreams, ambition, and a future worth believing in.

I hope you never forget how much potential you carry. May you continue to grow, discover new possibilities, and become even more confident in the person you are becoming.

You deserve to celebrate not only your birthday, but also every little victory that has brought you this far.

Keep shining, keep smiling, and most importantly, keep being yourself.

Here is to another beautiful chapter of your life.

With admiration and warm wishes,

Tomkaka

December 2026`;

export function BirthdayLetter() {
  const still = useReducedMotion();
  const [n, setN] = useState(still ? letter.length : 0);
  useEffect(() => { if (n >= letter.length) return; const id = setTimeout(() => setN(n + 3), 45); return () => clearTimeout(id); }, [n]);
  return (
    <motion.article initial={{ opacity: 0, y: 120, rotateX: -70 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.6 }} style={{ transformOrigin: "top" }}
      className="paper relative mx-auto max-w-xl p-7 pt-10 text-wine" onClick={() => setN(letter.length)}>
      <span className="clip" /><img src={thumb(portraits.letter)} alt="Rose" loading="lazy" className="float-right mb-3 ml-4 w-28 rotate-3 border-[6px] border-white shadow-lg" />
      <p className="sr-only">{letter}</p>
      <p aria-hidden className="whitespace-pre-wrap font-type text-[15px] leading-7">{letter.slice(0, n)}<span className="invisible">{letter.slice(n)}</span></p>
      <p className="mt-6 -rotate-3 font-hand text-3xl underline">Good things look beautiful on you.</p>
    </motion.article>
  );
}

export function AnimatedEnvelope({ sound }: { sound: boolean }) {
  const [open, setOpen] = useState(false), [read, setRead] = useState(false);
  const go = () => {
    setOpen(true);
    if (sound) { if (audio.paper) void new Audio(audio.paper).play().catch(() => {}); else rustle(); }
    setTimeout(() => setRead(true), 1800);
  };
  return (
    <section id="letter" className="chapter bg-ivory">
      {read ? <BirthdayLetter /> : (
        <button onClick={go} disabled={open} aria-label="Open the letter to Rose" className="relative mx-auto block aspect-[3/2] w-full max-w-md [perspective:900px]">
          <span className="absolute inset-0 bg-dark shadow-2xl" />
          <motion.span className="paper absolute inset-x-5 top-4 h-3/4" animate={open ? { y: -110 } : {}} transition={{ delay: 0.8, duration: 1 }} />
          <span className="absolute inset-0 bg-burgundy [clip-path:polygon(0_0,50%_55%,100%_0,100%_100%,0_100%)]" />
          <motion.span className="absolute inset-x-0 top-0 h-[58%] origin-top bg-wineink [clip-path:polygon(0_0,100%_0,50%_100%)]" animate={{ rotateX: open ? 180 : 0, zIndex: open ? 0 : 2 }} transition={{ delay: 0.4, duration: 0.8 }} />
          <motion.span className="seal absolute left-1/2 top-[46%] z-10 -ml-8" animate={open ? { scale: 1.3, opacity: 0, y: 30, rotate: 25 } : {}}>R</motion.span>
          <span className="absolute bottom-3 left-4 z-[3] text-left font-type text-sm text-ivory">TO: ROSE<br />FROM: TOMKAKA<br />PERSONAL &amp; CONFIDENTIAL</span>
        </button>
      )}
      {!open && <p className="mt-5 text-center font-hand text-2xl text-burgundy">Tap to open</p>}
    </section>
  );
}
