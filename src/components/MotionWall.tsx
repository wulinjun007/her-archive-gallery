import { useState } from 'react'
import { Film, Play } from 'lucide-react'
import { MOTION_REELS, OFFICIAL_STAGE_FILMS } from '../data/archive'
import { assetUrl } from '../lib/media'

export function MotionWall() {
  const [activeYouTube, setActiveYouTube] = useState<Record<string, boolean>>({})

  const [leadReel, ...liveReels] = MOTION_REELS

  return (
    <section
      id="motion-wall"
      className="mt-24 scroll-mt-40 border-t border-[var(--hairline)] pt-16"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="tabular-nums text-xs font-medium tracking-[0.16em] text-[var(--accent)]">
            04 · 移动影像与实况瞬间
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-normal tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            声影与动态时刻
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
          静态照片之外，保留海风、现场灯光与快门前后四秒的呼吸。短片在浏览器内顺滑静音播映，长片点击后才加载。
        </p>
      </div>

      {/* Row 1: Widescreen Coastal Feature + Editorial Caption (zero orphan cols) */}
      {leadReel && (
        <article className="mb-8 grid items-end gap-6 lg:grid-cols-[1.45fr_0.55fr]">
          <div
            className="relative overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--bg-elevated)]"
            style={{ aspectRatio: '16 / 9', boxShadow: 'var(--shadow-frame)' }}
          >
            <video
              src={assetUrl(leadReel.videoSrc)}
              poster={assetUrl(leadReel.posterSrc)}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:pb-2">
            <p className="tabular-nums text-[11px] tracking-[0.14em] text-[var(--accent)]">
              MOTION LEAD · {leadReel.duration}
            </p>
            <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
              {leadReel.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {leadReel.caption}
            </p>
            <p className="mt-3 text-xs text-[var(--ink-tertiary)]">{leadReel.location}</p>
          </div>
        </article>
      )}

      {/* Row 2: Balanced 3-Column Apple Live Photo Trio */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {liveReels.map((reel) => (
          <article key={reel.id} className="flex flex-col">
            <div
              className="relative overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--bg-elevated)]"
              style={{ aspectRatio: '4 / 5', boxShadow: 'var(--shadow-frame)' }}
            >
              <video
                src={assetUrl(reel.videoSrc)}
                poster={assetUrl(reel.posterSrc)}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
              <div>
                <h3 className="text-[14.5px] font-medium text-[var(--ink-primary)]">{reel.title}</h3>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">{reel.caption}</p>
              </div>
              <span className="tabular-nums shrink-0 text-[11px] text-[var(--ink-tertiary)]">
                {reel.duration}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Click-to-load YouTube Official Film Facade */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {OFFICIAL_STAGE_FILMS.map((film) => {
          const loaded = Boolean(activeYouTube[film.id])
          return (
            <div
              key={film.id}
              className="overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--bg-elevated)]"
              style={{ boxShadow: 'var(--shadow-frame)' }}
            >
              <div className="relative aspect-video w-full bg-black">
                {loaded ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1`}
                    title={film.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveYouTube((prev) => ({ ...prev, [film.id]: true }))}
                    className="group relative flex h-full w-full items-center justify-center text-left"
                  >
                    <img
                      src={assetUrl(film.posterSrc)}
                      alt={film.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-85 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#1d1d1f] shadow-lg transition group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white">
                      <div>
                        <p className="font-editorial text-lg">{film.title}</p>
                        <p className="mt-0.5 text-xs text-white/75">{film.subtitle}</p>
                      </div>
                      <Film className="h-4 w-4 text-white/70" />
                    </div>
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
