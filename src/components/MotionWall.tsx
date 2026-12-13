import { useState } from 'react'
import { Film, Play } from 'lucide-react'
import { MOTION_REELS, OFFICIAL_STAGE_FILMS } from '../data/archive'
import { assetUrl } from '../lib/media'

export function MotionWall() {
  const [activeYouTube, setActiveYouTube] = useState<Record<string, boolean>>({})

  return (
    <section id="motion-wall" className="mt-24 border-t border-[var(--hairline)] pt-16">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
            Motion & Live Moments
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-normal tracking-tight text-[var(--ink-primary)] sm:text-4xl">
            声影与动态时刻
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
          静态照片之外，保留风声、灯光呼吸与现场映像。本地 MP4 实况默认静音流畅加载；官方长视频采用点击后按需载入，不拖慢首屏。
        </p>
      </div>

      {/* Local HTML5 <video> clips */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {MOTION_REELS.map((reel, idx) => (
          <article
            key={reel.id}
            className={`flex flex-col ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
          >
            <div
              className="relative overflow-hidden rounded-[20px] border border-[var(--hairline)] bg-[var(--bg-elevated)]"
              style={{ aspectRatio: idx === 0 ? '16 / 9' : '4 / 5', boxShadow: 'var(--shadow-frame)' }}
            >
              <video
                src={assetUrl(reel.videoSrc)}
                poster={assetUrl(reel.posterSrc)}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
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
                      className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-90"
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
