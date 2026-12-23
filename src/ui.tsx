import { motion } from "framer-motion";
import type { ReactNode } from "react";
export const Reveal = ({ children, d = 0, className = "" }: { children: ReactNode; d?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.1, delay: d }}>{children}</motion.div>
);
let ctx: AudioContext | undefined;
export const unlock = () => { ctx ??= new AudioContext(); void ctx.resume(); };
function tone(f: number, at: number, len: number, vol = 0.07) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
  o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
}
export const ring = () => [0, 0.18, 0.36, 0.54].forEach((t, i) => tone(i % 2 ? 1047 : 880, t, 0.3));
export const rustle = () => {
  if (!ctx) return;
  const b = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate), d = b.getChannelData(0);
  d.forEach((_, i) => (d[i] = (Math.random() * 2 - 1) * 0.08 * (1 - i / d.length)));
  const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start();
};
