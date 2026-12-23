import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { audio } from "./config";
import { IncomingCall, ActiveBirthdayCall } from "./Call";
import { MagazineCover, AnimatedEnvelope } from "./Story";
import { RibbonPhotoAlbum, PolaroidGallery, EditorialGallery } from "./Archive";
import { CareerTribute, ArtistNote, NextChapter, FinalPage, DigitalGiftFooter } from "./Career";

export function AudioController({ sound, playing, toggle }: { sound: boolean; playing: boolean; toggle: () => void }) {
  const ref = useRef<HTMLAudioElement>(null);
  useEffect(() => { const a = ref.current; if (!a) return; a.volume = 0.25; if (sound && playing) void a.play().catch(() => {}); else a.pause(); }, [sound, playing]);
  return (<>
    {audio.music && <audio ref={ref} src={audio.music} loop />}
    <button onClick={toggle} aria-label={sound ? "Turn sound off" : "Turn sound on"} className="glass fixed right-3 top-[max(.75rem,env(safe-area-inset-top))] z-[60] rounded-full p-3 text-white">{sound ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
  </>);
}

const chapters = [["cover", "The Cover"], ["letter", "A Letter for Rose"], ["archive", "The Rose Archives"], ["dance", "Beyond the Dance"], ["note", "A Note to the Artist"], ["next", "The Next Chapter"], ["final", "The Final Page"]];
export function ChapterNavigation() {
  const { scrollYProgress } = useScroll();
  return (<>
    <motion.div aria-hidden className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-burgundy" style={{ scaleX: scrollYProgress }} />
    <nav aria-label="Chapters" className="fixed bottom-[env(safe-area-inset-bottom)] left-1/2 z-40 flex -translate-x-1/2 rounded-full bg-charcoal/85 px-2 text-ivory">
      {chapters.map(([id, name], i) => <a key={id} href={`#${id}`} aria-label={name} title={name} className="px-3 py-3 font-title">{i + 2}</a>)}
    </nav>
  </>);
}

export default function App() {
  const [stage, setStage] = useState<"ring" | "call" | "book">("ring");
  const [sound, setSound] = useState(true), [run, setRun] = useState(0);
  const replay = () => { scrollTo(0, 0); setRun(run + 1); setStage("ring"); };
  return (
    <MotionConfig reducedMotion="user">
      <AudioController sound={sound} playing={stage === "book"} toggle={() => setSound(!sound)} />
      <AnimatePresence mode="wait">
        <motion.main key={stage + run} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          {stage === "ring" && <IncomingCall sound={sound} onAnswer={() => setStage("call")} />}
          {stage === "call" && <ActiveBirthdayCall sound={sound} onDone={() => setStage("book")} />}
          {stage === "book" && <>
            <MagazineCover />
            <AnimatedEnvelope sound={sound} />
            <section id="archive" className="chapter space-y-24 bg-paper">
              <header className="text-center"><h2 className="font-head text-5xl md:text-8xl">The Rose Archives</h2><p className="font-title text-2xl italic">Some moments deserve to be kept forever.</p></header>
              <RibbonPhotoAlbum /><PolaroidGallery /><EditorialGallery />
            </section>
            <CareerTribute /><ArtistNote /><NextChapter /><FinalPage onReplay={replay} /><DigitalGiftFooter />
          </>}
        </motion.main>
      </AnimatePresence>
      {stage === "book" && <ChapterNavigation />}
    </MotionConfig>
  );
}
