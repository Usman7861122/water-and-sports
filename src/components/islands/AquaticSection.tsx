import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

type Props = { src: string; poster?: string };

const POINTS = ['Hip or knee arthritis', 'Low back pain and sciatica', 'Joint replacement recovery', 'Pain with weight-bearing', 'Deconditioning'];

/** Home 2: aquatic therapy, one of WSPT's biggest differences. Uses WSPT's own pool video. */
export default function AquaticSection({ src, poster }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); v.controls = true; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  const toggle = () => { const v = ref.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); };
  return (
    <section id="aquatic" className="section relative overflow-hidden bg-mist/60" aria-labelledby="aquatic-title">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal><p className="eyebrow">Aquatic physical therapy</p></Reveal>
          <Reveal delay={0.08}><h2 id="aquatic-title" className="h-section mt-5">Heal in the <em>water.</em></h2></Reveal>
          <Reveal delay={0.14}>
            <p className="lead mt-6 max-w-xl">Aquatic physical therapy uses water buoyancy and resistance to support movement and exercise when land-based activity is difficult. Your therapist designs an individualized program and progresses toward functional goals on land as appropriate.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul role="list" className="mt-7 grid gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.98rem] text-ink">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.26}>
            <p className="mt-6 text-sm text-muted">Aquatic therapy is used when it is right for you. It is not part of everyone’s care. Ask your therapist if it is a good fit, and call your clinic to ask about availability.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/aquatic-therapy/" className="btn btn-ink">Explore aquatic therapy</a>
              <a href="/locations/mission-beach/" className="btn btn-outline">Visit Mission Beach</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="relative pb-4 pr-4">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.5rem] border border-sky" aria-hidden="true" />
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-ink shadow-[0_40px_80px_-40px_rgb(10_27_51/0.55)]">
              {src ? (
                <>
                  <video ref={ref} className="absolute inset-0 h-full w-full bg-black object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label="Aquatic therapy at The Plunge in Mission Beach" />
                  <button type="button" onClick={toggle} aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className="absolute bottom-4 right-4 inline-flex min-h-11 items-center rounded-full bg-ink/70 px-4 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-ink">{muted ? 'Sound off' : 'Sound on'}</button>
                </>
              ) : (
                <img src={poster} alt="The Plunge pool at our Mission Beach clinic" className="h-full w-full object-cover" />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
