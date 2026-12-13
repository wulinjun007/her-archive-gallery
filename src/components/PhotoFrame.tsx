import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Disc } from 'lucide-react'
import type { ArchivePhoto } from '../data/archive'
import { assetUrl } from '../lib/media'

interface PhotoFrameProps {
  photo: ArchivePhoto
  customImageUrl?: string
  customTitle?: string
  customDate?: string
  customLocation?: string
  priority?: boolean
  leadFrame?: boolean
  aspectClass?: string
  containOnWide?: boolean
  showIndexBadge?: boolean
  showExifFooter?: boolean
  onSelect: (photo: ArchivePhoto) => void
}

export function PhotoFrame({
  photo,
  customImageUrl,
  customTitle,
  customDate,
  customLocation,
  priority = false,
  leadFrame = false,
  aspectClass,
  containOnWide = false,
  showIndexBadge = false,
  showExifFooter = false,
  onSelect,
}: PhotoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [liveActive, setLiveActive] = useState(false)

  const displayTitle = customTitle || photo.title
  const displayDate = customDate || photo.date
  const displayLocation = customLocation || photo.location
  const mainSrc = customImageUrl || assetUrl(photo.src1280)
  const thumbSrc = customImageUrl || assetUrl(photo.src640)
  const hasLive = Boolean(photo.liveVideo && !customImageUrl)

  const handleEnter = () => {
    if (!hasLive || !videoRef.current) return
    setLiveActive(true)
    videoRef.current.currentTime = 0
    videoRef.current.play().catch(() => {})
  }

  const handleLeave = () => {
    if (!hasLive || !videoRef.current) return
    videoRef.current.pause()
    setLiveActive(false)
  }

  const isWidePanorama = containOnWide && photo.aspectRatio > 1.5
  const imgSrcSet = customImageUrl || leadFrame ? undefined : `${thumbSrc} 640w, ${mainSrc} 1280w`
  const imgSizes = leadFrame
    ? '(max-width: 768px) 94vw, 920px'
    : '(max-width: 768px) 94vw, (max-width: 1280px) 46vw, 620px'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.988 }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      className="group relative flex flex-col"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        onClick={() => onSelect(photo)}
        aria-label={`打开影像：${displayTitle}`}
        className="relative w-full overflow-hidden rounded-[18px] border border-[var(--hairline)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        style={{
          backgroundColor: photo.dominantHex,
          boxShadow: 'var(--shadow-frame)',
          aspectRatio: aspectClass ? undefined : String(photo.aspectRatio),
        }}
      >
        <div className={aspectClass ? `relative w-full ${aspectClass}` : 'relative h-full w-full'}>
          <img
            src={mainSrc}
            srcSet={imgSrcSet}
            sizes={imgSizes}
            width={photo.width}
            height={photo.height}
            alt={`${displayTitle} — ${displayLocation} (${displayDate})`}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.025] ${
              isWidePanorama ? 'object-contain p-2' : 'object-cover object-top'
            }`}
          />

          {hasLive && photo.liveVideo && (
            <video
              ref={videoRef}
              src={assetUrl(photo.liveVideo)}
              poster={mainSrc}
              muted
              loop
              playsInline
              preload="none"
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                liveActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,14,16,0.02) 45%, rgba(14,14,16,0.72) 100%)',
            }}
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
            {showIndexBadge ? (
              <span className="apple-specular-glass tabular-nums rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wider text-white/95">
                {String(photo.index).padStart(2, '0')}
              </span>
            ) : (
              <span />
            )}
            {hasLive && (
              <span className="apple-specular-glass inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide text-white">
                <Disc className={`h-3 w-3 ${liveActive ? 'animate-spin' : ''}`} />
                实况
              </span>
            )}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="font-editorial text-[15px] leading-snug text-white">{displayTitle}</p>
            <p className="tabular-nums mt-0.5 text-[11px] tracking-wide text-white/75">
              {displayDate} · {displayLocation}
            </p>
          </div>
        </div>
      </button>

      {showExifFooter && (
        <div className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
          <div className="min-w-0">
            <h3 className="truncate text-[13.5px] font-medium tracking-tight text-[var(--ink-primary)]">
              {displayTitle}
            </h3>
            <p className="tabular-nums truncate text-[11.5px] text-[var(--ink-secondary)]">
              {displayDate} · {displayLocation}
            </p>
          </div>
          <span className="tabular-nums shrink-0 text-[10.5px] text-[var(--ink-tertiary)]">
            {photo.exif}
          </span>
        </div>
      )}
    </motion.article>
  )
}
