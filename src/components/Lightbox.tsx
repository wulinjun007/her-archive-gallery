import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Disc, ExternalLink, MapPin, X } from 'lucide-react'
import type { ArchivePhoto } from '../data/archive'
import type { SiteProfileOverride } from '../lib/media'
import { assetUrl } from '../lib/media'

interface LightboxProps {
  photo: ArchivePhoto | null
  photos: ArchivePhoto[]
  profile: SiteProfileOverride
  onClose: () => void
  onNavigate: (photo: ArchivePhoto) => void
}

export function Lightbox({ photo, photos, profile, onClose, onNavigate }: LightboxProps) {
  const [playLive, setPlayLive] = useState(false)

  useEffect(() => {
    setPlayLive(false)
  }, [photo?.id])

  useEffect(() => {
    if (!photo) return
    const idx = photos.findIndex((p) => p.id === photo.id)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && idx >= 0 && idx < photos.length - 1) {
        onNavigate(photos[idx + 1])
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        onNavigate(photos[idx - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [photo, photos, onClose, onNavigate])

  if (!photo) return null
  const currentIdx = photos.findIndex((p) => p.id === photo.id)
  const ov = profile.photos[photo.id]
  const imgSrc = ov?.customDataUrl || assetUrl(photo.src1280)
  const title = ov?.title || photo.title
  const note = ov?.note || photo.note
  const date = ov?.date || photo.date
  const location = ov?.location || photo.location

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.97, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.97, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="relative grid max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[24px] border border-white/15 bg-[#121214] text-white shadow-2xl lg:grid-cols-[1fr_360px]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Media Stage */}
          <div className="relative flex min-h-[340px] items-center justify-center bg-black p-4 sm:p-8">
            {playLive && photo.liveVideo && !ov?.customDataUrl ? (
              <video
                src={assetUrl(photo.liveVideo)}
                poster={imgSrc}
                autoPlay
                loop
                muted
                playsInline
                className="max-h-[76vh] w-auto rounded-xl object-contain"
              />
            ) : (
              <img
                src={imgSrc}
                alt={title}
                className="max-h-[76vh] w-auto rounded-xl object-contain"
              />
            )}

            {currentIdx > 0 && (
              <button
                type="button"
                aria-label="上一张"
                onClick={() => onNavigate(photos[currentIdx - 1])}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {currentIdx < photos.length - 1 && (
              <button
                type="button"
                aria-label="下一张"
                onClick={() => onNavigate(photos[currentIdx + 1])}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Museum Plaque Info */}
          <div className="flex flex-col justify-between border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="tabular-nums text-xs tracking-widest text-white/50">
                  FRAME {String(photo.index).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭灯箱"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <span className="inline-block rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-white/75">
                  {photo.scenario}
                </span>
                <h2 className="font-editorial mt-3 text-2xl leading-snug text-white">{title}</h2>
                <p className="mt-1 text-xs tracking-wide text-white/50">{photo.subtitle}</p>
              </div>

              <p className="mt-6 border-l-2 border-[#d98a7c] pl-4 text-[15px] leading-relaxed text-white/85">
                {note}
              </p>

              {photo.liveVideo && !ov?.customDataUrl && (
                <button
                  type="button"
                  onClick={() => setPlayLive((v) => !v)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/20"
                >
                  <Disc className={`h-3.5 w-3.5 ${playLive ? 'animate-spin' : ''}`} />
                  {playLive ? '暂停实况片段' : '播放 Apple Live 实况'}
                </button>
              )}
            </div>

            <div className="mt-8 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-white/45" />
                <span>{location}</span>
              </div>
              <div className="tabular-nums flex items-center justify-between">
                <span>拍摄日期 · {date}</span>
                <span>{photo.era}</span>
              </div>
              <div className="tabular-nums flex items-center justify-between text-white/45">
                <span>{photo.exif}</span>
                <span>{photo.license}</span>
              </div>
              {!ov?.customDataUrl && (
                <a
                  href={photo.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 pt-1 text-[11px] text-[#d98a7c] hover:underline"
                >
                  Wikimedia Commons 原图署名与授权
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
