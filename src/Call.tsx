import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { MessageCircle, Voicemail, Phone } from "lucide-react";
import { audio, portraits } from "./config";
import { ring, unlock } from "./ui";

const script = ["Hello, superstar!", "I know your birthday was yesterday, but someone as extraordinary as you deserves more than just one day of celebration.", "Today is about you. Your talent, your journey, your beautiful energy, and everything you are becoming.", "So take a moment, enjoy this little surprise, and welcome to your very own edition.", "Happy belated birthday, Rose."];

export function IncomingCall({ sound, onAnswer }: { sound: boolean; onAnswer: () => void }) {
  const x = useMotionValue(0), track = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false), [note, setNote] = useState(false);
  useEffect(() => {
    if (!touched || !sound) return;
    const file = audio.ringtone ? new Audio(audio.ringtone) : null;
    if (file) { file.loop = true; void file.play().catch(() => {}); return () => file.pause(); }
    ring(); const id = setInterval(ring, 2200); return () => clearInterval(id);
  }, [touched, sound]);
  const release = () => {
    const max = (track.current?.offsetWidth ?? 300) - 80;
    if (x.get() > max * 0.75) onAnswer(); else void animate(x, 0);
  };
  return (
    <div className="screen" onPointerDown={() => { unlock(); setTouched(true); }} style={{ backgroundImage: `linear-gradient(#0008,#0002 40%,#000a),url(${portraits.call})` }}>
      <div className="text-center font-sans"><p className="text-xl">mobile</p><h1 className="text-5xl font-semibold leading-tight">Your Birthday<br />is Calling…</h1></div>
      <div className="mt-auto w-full max-w-sm">
        {note && <p className="glass mb-4 rounded-2xl p-4 font-type">Happy belated birthday, Rose. I made you a little something. Answer when you are ready.</p>}
        <div className="mb-8 flex justify-between px-4 text-sm">
          <button onClick={() => setNote(!note)} className="grid justify-items-center gap-2"><span className="glass round"><MessageCircle /></span>Message</button>
          <button onClick={onAnswer} className="grid justify-items-center gap-2"><span className="glass round"><Voicemail /></span>Voicemail</button>
        </div>
        <div ref={track} className="glass relative h-20 rounded-full p-2">
          <span className="absolute inset-0 grid place-items-center pl-12 text-xl opacity-70">slide to answer</span>
          <motion.button aria-label="Answer call" drag="x" dragConstraints={track} dragElastic={0} dragMomentum={false} style={{ x }} onDragEnd={release}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onAnswer()} className="relative grid h-16 w-16 place-items-center rounded-full bg-white">
            <motion.span animate={{ rotate: [0, -12, 12, -8, 0] }} transition={{ repeat: Infinity, repeatDelay: 1.4, duration: 0.7 }}><Phone className="fill-green-500 text-green-500" /></motion.span>
          </motion.button>
        </div>
        <button onClick={onAnswer} className="mt-3 w-full py-2 text-sm underline">Tap to answer</button>
      </div>
    </div>
  );
}

export function ActiveBirthdayCall({ sound, onDone }: { sound: boolean; onDone: () => void }) {
  const [secs, setSecs] = useState(0), [done, setDone] = useState(false), [missing, setMissing] = useState(false);
  const ref = useRef<HTMLAudioElement>(null);
  useEffect(() => { void ref.current?.play().catch(() => setMissing(true)); }, []);
  useEffect(() => { if (done) return; const id = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(id); }, [done]);
  return (
    <div className="screen bg-oxblood">
      <audio ref={ref} src={audio.voice} muted={!sound} onEnded={() => setDone(true)} onError={() => setMissing(true)} />
      <p className="font-head text-4xl">Rose’s birthday</p>
      <p aria-label="Call duration">{String((secs / 60) | 0).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}</p>
      <div className="my-8 flex h-16 items-center gap-1" aria-hidden>
        {Array.from({ length: 28 }, (_, i) => <motion.i key={i} className="w-1 rounded bg-ivory" animate={{ height: done ? 4 : [6, 14 + ((i * 17) % 46), 6] }} transition={{ repeat: done ? 0 : Infinity, duration: 0.9 + (i % 5) * 0.12 }} />)}
      </div>
      <div className="max-w-md space-y-3 overflow-y-auto text-center font-title text-xl">
        {missing && <p className="font-sans text-xs opacity-70">The recording isn’t available yet, so here is the written greeting.</p>}
        {script.map((l) => <p key={l}>{l}</p>)}
      </div>
      <button onClick={onDone} className="btn mt-auto">{done ? "Open Your Surprise" : "Skip and open your surprise"}</button>
    </div>
  );
}
