import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { VIDEOS, VIDEO_CATEGORIES, PLACES, fmtTime, posterUrl, videoUrl, VIDEO_BASE } from '../../data/videos';
import { EASE } from '../../lib/animations';
import Reveal from './Reveal';
import Waves from './Waves';

const Play = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
);

export default function VideoPlaylist({ filter, place: only, eyebrow = 'Watch', title }: { filter?: string[]; place?: string; eyebrow?: string; title?: string }) {
  const reduce = useReducedMotion();
  const all = useMemo(() => VIDEOS.filter((v) => v.playlist && (!filter || filter.includes(v.id)) && (!only || v.place === only)), [filter, only]);
  const cats = useMemo(() => VIDEO_CATEGORIES.filter((c) => all.some((v) => v.category === c.id)), [all]);
  const [tab, setTab] = useState('all');
  const [place, setPlace] = useState('all');
  const base = only ? all : tab === 'all' ? all.filter((v) => v.category !== 'patients' || v.featured) : all.filter((v) => v.category === tab);
  const list = tab === 'patients' && place !== 'all' ? base.filter((v) => v.place === place) : base;
  const places = PLACES.filter((p) => all.some((v) => v.place === p.id));
  const [activeId, setActiveId] = useState(all[0]?.id);
  const [playing, setPlaying] = useState(false);

  if (!VIDEO_BASE || all.length === 0) return null;

  const active = list.find((v) => v.id === activeId) ?? list[0];
  const catLabel = (id: string) => VIDEO_CATEGORIES.find((c) => c.id === id)?.label ?? '';

  const pick = (id: string) => { setActiveId(id); setPlaying(true); };
  const chooseTab = (id: string) => {
    setTab(id); setPlace('all'); setPlaying(false);
    const next = id === 'all' ? all.filter((v) => v.category !== 'patients' || v.featured) : all.filter((v) => v.category === id);
    if (next[0]) setActiveId(next[0].id);
  };
  const choosePlace = (id: string) => {
    setPlace(id); setPlaying(false);
    const next = all.filter((v) => v.category === 'patients' && (id === 'all' || v.place === id));
    if (next[0]) setActiveId(next[0].id);
  };

  return (
    <section id="watch" className="section relative isolate overflow-hidden bg-sand pb-40 sm:pb-52 lg:pb-60" aria-labelledby="watch-title">
      <img src="/images/logo-mark.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1225" height="423"
        className="pointer-events-none absolute -right-[12rem] -top-4 -z-10 w-[40rem] max-w-none -rotate-6 select-none opacity-[0.1] md:-right-[14rem] md:top-2 md:w-[52rem]" />
      <Waves tone="blue" />
      <div className="wrap">
        <div className="flex min-w-0 flex-col gap-7 md:gap-9">
          <Reveal>
            <div>
              <p className="eyebrow">{eyebrow}</p>
              <h2 id="watch-title" className="h-section mt-5">{title ?? <>Real results, <em>in motion.</em></>}</h2>
            </div>
          </Reveal>
          {!only && <div role="tablist" aria-label="Video categories" className="min-w-0 max-w-full -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
            {[{ id: 'all', label: 'All videos' }, ...cats].map((c) => {
              const on = tab === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => chooseTab(c.id)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-[0.8125rem] font-medium tracking-[0.06em] transition-colors duration-300 ${on ? 'border-ink bg-ink text-white' : 'border-ink/20 bg-white/60 text-ink hover:border-ink/50 hover:bg-white'}`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>}
        </div>

        {!only && tab === 'patients' && places.length > 1 ? (
          <div role="group" aria-label="Filter by clinic" className="-mx-5 mt-6 flex min-w-0 gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
            {[{ id: 'all', label: 'All clinics' }, ...places].map((c) => {
              const on = place === c.id;
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => choosePlace(c.id)}
                  className={`min-h-11 shrink-0 rounded-full px-4 text-[0.78rem] font-medium tracking-[0.06em] transition-colors duration-300 ${on ? 'bg-brand text-white' : 'bg-white/70 text-ink/80 hover:bg-white'}`}>
                  {c.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Player */}
          <div className="min-w-0 lg:col-span-8">
            <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink shadow-[0_40px_80px_-40px_rgb(10_27_51/0.6)] md:rounded-[1.75rem]">
              <AnimatePresence mode="wait" initial={false}>
                {playing ? (
                  <motion.video
                    key={`v-${active.id}`}
                    className="absolute inset-0 h-full w-full bg-black object-contain"
                    src={videoUrl(active.path)}
                    poster={posterUrl(active.id)}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onEnded={() => setPlaying(false)}
                    aria-label={active.title}
                  />
                ) : (
                  <motion.button
                    key={`p-${active.id}`}
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 block h-full w-full text-left"
                    aria-label={`Play video: ${active.title}`}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <img src={posterUrl(active.id)} alt="" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" decoding="async" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" aria-hidden="true" />
                    <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-ink md:h-24 md:w-24" aria-hidden="true">
                      <span className="absolute -inset-2 rounded-full border border-white/25" />
                      <Play size={30} />
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-xs tracking-[0.1em] text-white backdrop-blur">{fmtTime(active.seconds)}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <div>
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-brand">{catLabel(active.category)}</p>
                <h3 className="mt-1 font-serif text-2xl text-ink md:text-3xl">{active.title}</h3>
                {active.sub ? <p className="mt-1 text-muted">{active.sub}</p> : null}
              </div>
              <a href="/testimonials/" className="link-arrow">Watch all testimonials <span aria-hidden="true">→</span></a>
            </div>
          </div>

          {/* Playlist */}
          <div className="min-w-0 lg:col-span-4">
            <ul className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:max-h-[34rem] lg:flex-col lg:overflow-y-auto lg:px-0 lg:pb-0 lg:pr-1" aria-label="Playlist">
              {list.map((v) => {
                const on = v.id === active.id;
                return (
                  <li key={v.id} className="w-[15rem] shrink-0 lg:w-auto">
                    <button
                      type="button"
                      onClick={() => pick(v.id)}
                      aria-current={on ? 'true' : undefined}
                      className={`group flex w-full items-center gap-4 rounded-2xl border p-2.5 text-left transition-colors duration-300 ${on ? 'border-brand/50 bg-white shadow-[0_18px_40px_-26px_rgb(10_27_51/0.5)]' : 'border-transparent hover:bg-white/70'}`}
                    >
                      <span className="relative block aspect-video w-28 shrink-0 overflow-hidden rounded-xl bg-ink sm:w-32">
                        <img src={posterUrl(v.id)} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                        <span className="absolute inset-0 grid place-items-center bg-ink/25 text-white transition-colors group-hover:bg-ink/10" aria-hidden="true"><Play size={18} /></span>
                        <span className="absolute bottom-1 right-1 rounded bg-ink/75 px-1.5 text-[0.65rem] text-white">{fmtTime(v.seconds)}</span>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-brand">{v.sub && v.category === 'patients' ? v.sub : catLabel(v.category)}</span>
                        <span className={`mt-0.5 block font-serif text-lg leading-snug ${on ? 'text-ink' : 'text-ink/85'}`}>{v.title}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
