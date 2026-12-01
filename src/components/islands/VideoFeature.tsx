import { useState } from 'react';
import Reveal from './Reveal';

const Play = () => (<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>);

type Props = { src: string; poster?: string; eyebrow?: string; title: string; text?: string; points?: { title: string; text: string }[] };

/** One large, quiet feature video with a heading. Renders a placeholder frame until a video is set. */
export default function VideoFeature({ src, poster, eyebrow = 'See it in action', title, text, points }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="section relative overflow-hidden bg-paper" aria-label={title}>
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><p className="eyebrow justify-center">{eyebrow}</p></Reveal>
          <Reveal delay={0.08}><h2 className="h-section mt-5">{title}</h2></Reveal>
          {text ? <Reveal delay={0.16}><p className="lead mt-5">{text}</p></Reveal> : null}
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
                ) : playing ? (
                  <video className="absolute inset-0 h-full w-full bg-black object-contain" src={src} poster={poster} controls autoPlay playsInline preload="metadata" aria-label={title} />
                ) : (
                  <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block h-full w-full" aria-label={`Play video: ${title}`}>
                    {poster ? <img src={poster} alt="" className="h-full w-full object-cover" decoding="async" loading="lazy" /> : null}
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-ink/10" aria-hidden="true" />
                    <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-ink md:h-24 md:w-24" aria-hidden="true"><Play /></span>
                  </button>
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
