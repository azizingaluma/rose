import { useState } from "react";
import { career, portraits, links } from "./config";
import { Reveal } from "./ui";

const tribute = ["Every movement tells a story.", "Behind every performance, every music video, and every moment in front of the camera is a level of dedication that many people never get to see.", "Throughout 2026, you have continued to express yourself through dance, collaborate with different artists, and build your identity within the entertainment industry.", "Every opportunity you have earned is a reminder that your talent deserves to be seen.", "People may watch a few seconds of a performance, but those few seconds represent practice, discipline, courage, and countless hours of commitment.", "Never underestimate the progress you have made.", "Be proud of every stage you have stepped onto, every camera you have performed in front of, and every opportunity that has allowed you to share your talent.", "Reycakimdoll is more than a stage name.", "It is an identity you are building through passion, consistency, and determination.", "And the most exciting part?", "Your story is far from finished."];

const Full = ({ src, line }: { src: string; line: string }) => (
  <div className="relative flex h-[100svh] items-end bg-cover bg-center p-8" style={{ backgroundImage: `linear-gradient(transparent 45%,#000c),url(${src})` }}>
    <Reveal><p className="font-hand text-4xl text-ivory">{line}</p></Reveal>
  </div>
);

export function CareerTribute() {
  return (
    <section id="dance" className="bg-oxblood text-ivory">
      {["She is not just a dancer.", "She is an artist.", "She is discipline in motion.", "She is a story still being written."].map((l, i) => (
        <div key={l} className={`flex min-h-[55svh] items-center px-6 ${i % 2 ? "justify-end text-right" : ""}`}><Reveal><h2 className="max-w-3xl font-head text-5xl md:text-8xl">{l}</h2></Reveal></div>
      ))}
      <Reveal className="px-4 py-24 text-center"><h3 className="font-head text-[11vw] leading-none">REYCAKIMDOLL</h3><p className="font-title text-2xl italic">The Artist. The Movement. The Journey.</p></Reveal>
      <Full src={portraits.career} line="2026 — A Year in Motion" />
      <div className="mx-auto max-w-2xl space-y-6 px-6 py-24 font-title text-2xl">{tribute.map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}</div>
      {career.map((c) => (
        <article key={c.title} className="mx-auto max-w-2xl border-t border-ivory/30 px-6 py-10">
          {c.image && <img src={c.image} alt={c.title} loading="lazy" className="mb-4 w-full" />}
          <h4 className="font-head text-3xl">{c.title}</h4><p>{[c.artist, c.date].filter(Boolean).join(", ")}</p><p className="font-title text-xl">{c.description}</p>
          {c.video && <a className="underline" href={c.video} target="_blank" rel="noreferrer">Watch the video</a>}
        </article>
      ))}
      <Full src={portraits.closing} line="The world has not seen everything you can become." />
    </section>
  );
}

export function ArtistNote() {
  return (
    <section id="note" className="chapter bg-oxblood">
      <Reveal className="paper relative mx-auto max-w-xl p-7 text-wineink">
        <span className="clip" />
        <h2 className="border-b border-current pb-3 pt-4 font-sans text-2xl font-bold">A NOTE TO THE ARTIST</h2>
        <p className="border-b border-current py-3 font-type text-sm">FROM: Someone who believes in your potential.<br />TO: Reycakimdoll.</p>
        <ul className="list-disc space-y-4 py-6 pl-5 font-type">
          {["Never allow rejection to make you question your talent.", "Keep practicing, even when nobody is watching.", "Protect your creativity and your peace.", "Celebrate your progress without comparing your journey to someone else’s.", "Be confident enough to enter rooms you once dreamed of being in.", "Stay humble, but never make yourself smaller to make others comfortable.", "Remember that consistency can take you places motivation alone cannot."].map((t) => <li key={t}>{t}</li>)}
        </ul>
        <Reveal d={0.4}><p className="-rotate-2 font-hand text-4xl underline">You are allowed to dream bigger.</p></Reveal>
        <p className="mt-8 flex justify-between border-y border-current py-3 font-type text-sm"><span>DATE: Today</span><span>VALID FOR: Always</span></p>
      </Reveal>
    </section>
  );
}

export function NextChapter() {
  return (
    <section id="next" className="chapter bg-dark text-center text-ivory">
      <Reveal><h2 className="font-title text-7xl leading-[.8] md:text-9xl">the<span className="block font-script">next</span>chapter</h2><p className="mt-6 font-head text-6xl">2027</p><p className="mt-3">A new year. A bigger vision. A stronger you.</p></Reveal>
      <div className="mx-auto mt-16 max-w-xl space-y-5 font-title text-xl">
        {["Rose,", "As you step into 2027, I hope you carry everything you have learned, everything you have overcome, and every reason you have to believe in yourself.", "May this be the year your talent reaches new audiences, your work opens bigger doors, and your name finds its way into rooms you have always dreamed of entering.", "May you collaborate with incredible artists, perform on bigger stages, discover new creative opportunities, and continue building a career that makes you proud.", "Do not be discouraged by slow progress. Not every season is meant for recognition; some seasons are meant for preparation.", "Keep showing up. Keep improving. Keep believing.", "There will be difficult days, but never let a difficult day convince you that you have a difficult future.", "Your journey belongs to you.", "Walk into 2027 with confidence, discipline, faith, and the courage to pursue everything you know you are capable of achieving.", "The next chapter is yours to write.", "Make it unforgettable."].map((t) => <Reveal key={t}><p>{t}</p></Reveal>)}
      </div>
      <p className="mt-16 font-head text-2xl">2027 — LET THE WORLD KNOW REYCAKIMDOLL.</p>
    </section>
  );
}

export const DigitalGiftFooter = () => (
  <footer className="bg-ivory px-6 py-10 text-center text-xs text-charcoal">CREATED BY DIGITAL GIFT<br />Turning emotions into digital experiences.<br />Designed by Tomkaka.</footer>
);

export function FinalPage({ onReplay }: { onReplay: () => void }) {
  const [msg, setMsg] = useState("");
  const share = async () => {
    const url = links.share || location.href;
    try {
      if (navigator.share) await navigator.share({ title: "The Rose Edition", url });
      else { await navigator.clipboard.writeText(url); setMsg("Link copied"); }
    } catch (e) { if ((e as Error).name !== "AbortError") setMsg(`Copy this link: ${url}`); }
  };
  return (
    <section id="final" className="chapter bg-oxblood text-center">
      <div className="paper relative mx-auto max-w-md -rotate-1 p-7 text-wine">
        <span className="clip" /><img src={portraits.final} alt="Rose" loading="lazy" className="mb-6 aspect-[4/5] w-full object-cover" />
        <span className="seal absolute -right-3 top-[45%]">R</span>
        <Reveal className="space-y-4 font-title text-xl italic"><h2 className="font-head text-4xl not-italic">Before you go…</h2><p>“I hope this little experience reminded you that your journey is worth celebrating, your talent is worth believing in, and your future is worth fighting for.</p><p>Never stop dancing.<br />Never stop dreaming.<br />Never stop becoming.”</p></Reveal>
        <Reveal d={0.6}><p className="mt-6 font-head text-2xl">Happy Belated Birthday, Rose.</p><p>With admiration, Tomkaka.</p><p className="mt-4 -rotate-2 font-hand text-3xl">See you at the top, superstar.</p></Reveal>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-ivory">
        <button className="btn" onClick={onReplay}>Experience Again</button>
        <button className="btn" onClick={share}>Share Your Edition</button>
        <button className="btn" onClick={() => links.business ? open(links.business, "_blank", "noopener") : setMsg("The Digital Gift link is coming soon.")}>Discover Digital Gift</button>
      </div>
      <p role="status" className="mt-3 text-ivory">{msg}</p>
    </section>
  );
}
