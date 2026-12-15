import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';


type Props = { src: string; poster?: string; eyebrow?: string; title: string; text?: string; cta?: { href: string; label: string }; points?: { title: string; text: string }[] };

/** One large, quiet feature video with a heading. Renders a placeholder frame until a video is set. */
export default function VideoFeature({ src, poster, eyebrow = 'See it in action', title, text, cta, points }: Props) {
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
    <section className="section relative overflow-hidden bg-paper" aria-label={title}>
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow justify-center">{eyebrow}</p></Reveal>
          <Reveal delay={0.08}><h2 className="h-section mt-5">{title}</h2></Reveal>
          {text ? <Reveal delay={0.16}><p className="lead mt-5">{text}</p></Reveal> : null}
          {cta ? <Reveal delay={0.2}><p className="mt-5"><a href={cta.href} className="link-arrow">{cta.label} <span aria-hidden="true">→</span></a></p></Reveal> : null}
        </div>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-5xl pb-4 pr-4 md:mt-16 md:pb-5 md:pr-5">
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.5rem] border border-sky md:translate-x-5 md:translate-y-5 md:rounded-[2rem]" aria-hidden="true" />
              <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-ink shadow-[0_40px_80px_-40px_rgb(10_27_51/0.55)] md:rounded-[2rem]">
                {!src ? (
                  <div className="grid h-full w-full place-items-center bg-[radial-gradient(60%_80%_at_50%_30%,rgb(61_108_158/0.4),transparent_70%)] text-center text-white/80">
                    <p className="font-serif text-xl italic">Video coming soon</p>
                  </div>
                ) : (
                  <>
                    <video ref={ref} className="absolute inset-0 h-full w-full bg-black object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={title} />
                    <button type="button" onClick={toggle} aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} className="absolute bottom-4 right-4 inline-flex h-12 items-center gap-2 rounded-full border border-white/50 bg-ink/55 px-5 text-sm font-medium text-white backdrop-blur-md transition-colors duration-300 hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:bottom-6 md:right-6">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
                        {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
                      </svg>
                      {muted ? 'Sound on' : 'Sound off'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </Reveal>
        {points && points.length > 0 ? (
          <ul className="mx-auto mt-14 grid max-w-5xl gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={0.08 * i}>
                <li className="border-t border-ink/15 pt-5">
                  <h3 className="font-serif text-xl text-ink md:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
