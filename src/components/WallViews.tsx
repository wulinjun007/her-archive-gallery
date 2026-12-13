import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ArchivePhoto, WallMode } from '../data/archive'
import { CHAPTER_LETTERS, MOOD_SWATCH } from '../data/archive'
import type { SiteProfileOverride } from '../lib/media'
import { PhotoFrame } from './PhotoFrame'

interface WallViewsProps {
  mode: WallMode
  photos: ArchivePhoto[]
  profile: SiteProfileOverride
  onSelect: (photo: ArchivePhoto) => void
}

export function WallViews({ mode, photos, profile, onSelect }: WallViewsProps) {
  const railRef = useRef<HTMLDivElement | null>(null)

  if (photos.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-elevated)] px-6 py-16 text-center">
        <p className="font-editorial text-lg text-[var(--ink-primary)]">当前筛选条件下暂无影像</p>
        <p className="mt-2 text-sm text-[var(--ink-secondary)]">
          可以切回「全部四季」或「全部色调」查看全部馆藏时刻。
        </p>
      </div>
    )
  }

  if (mode === 'editorial') {
    const [lead, ...rest] = photos
    const leadOv = profile.photos[lead.id]
    return (
      <div className="space-y-8">
        {/* Curated Asymmetric Lead Spread (Kinfolk / Apple Editorial rhythm) */}
        <div className="grid items-end gap-6 border-b border-[var(--hairline)] pb-10 lg:grid-cols-[1.35fr_0.65fr]">
          <PhotoFrame
            photo={lead}
            customImageUrl={leadOv?.customDataUrl}
            customTitle={leadOv?.title}
            customDate={leadOv?.date}
            customLocation={leadOv?.location}
            priority
            leadFrame
            aspectClass={lead.aspectRatio > 1 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
            showIndexBadge
            onSelect={onSelect}
          />
          <div className="flex flex-col justify-end lg:pb-2">
            <p className="tabular-nums text-[11px] tracking-[0.16em] text-[var(--accent)]">
              OPENING PLATE · {String(lead.index).padStart(2, '0')}
            </p>
            <h3 className="font-editorial mt-2 text-2xl font-normal leading-snug text-[var(--ink-primary)]">
              {leadOv?.title || lead.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {leadOv?.note || lead.note}
            </p>
            <p className="tabular-nums mt-4 text-xs text-[var(--ink-tertiary)]">
              {leadOv?.date || lead.date} · {leadOv?.location || lead.location}
            </p>
          </div>
        </div>

        {/* Height-balanced 3-column editorial masonry (prevents column overhang) */}
        {rest.length > 0 && (() => {
          const cols: ArchivePhoto[][] = [[], [], []]
          const heights = [0, 0, 0]
          for (const item of rest) {
            const minIdx = heights.indexOf(Math.min(...heights))
            cols[minIdx].push(item)
            heights[minIdx] += 1 / Math.max(0.5, item.aspectRatio)
          }
          return (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cols.map((colItems, colIdx) => (
                <div
                  key={colIdx}
                  className={`flex flex-col gap-6 ${colIdx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  {colItems.map((photo, idx) => {
                    const ov = profile.photos[photo.id]
                    return (
                      <PhotoFrame
                        key={photo.id}
                        photo={photo}
                        customImageUrl={ov?.customDataUrl}
                        customTitle={ov?.title}
                        customDate={ov?.date}
                        customLocation={ov?.location}
                        priority={colIdx < 2 && idx === 0}
                        showExifFooter={idx % 2 === 0}
                        onSelect={onSelect}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          )
        })()}
      </div>
    )
  }

  if (mode === 'contact') {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, idx) => {
          const ov = profile.photos[photo.id]
          return (
            <div key={photo.id} className="flex flex-col">
              <PhotoFrame
                photo={photo}
                customImageUrl={ov?.customDataUrl}
                customTitle={ov?.title}
                customDate={ov?.date}
                customLocation={ov?.location}
                priority={idx < 4}
                aspectClass="aspect-[4/5]"
                containOnWide
                showIndexBadge
                showExifFooter
                onSelect={onSelect}
              />
              <div className="mt-1.5 flex items-center gap-2 px-1">
                <span
                  className="h-2 w-2 rounded-full border border-black/10"
                  style={{ backgroundColor: MOOD_SWATCH[photo.mood] }}
                />
                <span className="text-[11px] text-[var(--ink-tertiary)]">{photo.scenario}</span>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  if (mode === 'filmstrip') {
    const scrollByCard = (dir: number) => {
      if (!railRef.current) return
      railRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' })
    }
    return (
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <p className="tabular-nums text-xs tracking-wider text-[var(--ink-secondary)]">
            35MM FILMSTRIP · 共 {photos.length} 格影像（支持横向滚轮或左右箭头翻阅）
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="上一格胶片"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-page)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="下一格胶片"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-page)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={railRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1"
        >
          {photos.map((photo, idx) => {
            const ov = profile.photos[photo.id]
            return (
              <div key={photo.id} className="w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[380px]">
                <PhotoFrame
                  photo={photo}
                  customImageUrl={ov?.customDataUrl}
                  customTitle={ov?.title}
                  customDate={ov?.date}
                  customLocation={ov?.location}
                  priority={idx < 3}
                  aspectClass="aspect-[3/4]"
                  showIndexBadge
                  showExifFooter
                  onSelect={onSelect}
                />
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Chronological Chapter Timeline
  const chapters = [
    { key: '2012–2015', match: (p: ArchivePhoto) => Number(p.date.slice(0, 4)) <= 2015 },
    {
      key: '2017–2022',
      match: (p: ArchivePhoto) => {
        const y = Number(p.date.slice(0, 4))
        return y >= 2016 && y <= 2022
      },
    },
    { key: '2023–2024', match: (p: ArchivePhoto) => Number(p.date.slice(0, 4)) >= 2023 },
  ]

  return (
    <div className="space-y-16">
      {chapters.map((ch) => {
        const group = photos.filter(ch.match)
        if (group.length === 0) return null
        const letter = CHAPTER_LETTERS[ch.key]
        return (
          <section
            key={ch.key}
            className="grid gap-8 border-t border-[var(--hairline)] pt-10 lg:grid-cols-[290px_1fr]"
          >
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="tabular-nums text-xs font-medium tracking-widest text-[var(--accent)]">
                {letter.year}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-normal tracking-tight text-[var(--ink-primary)]">
                {letter.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {letter.body}
              </p>
              <p className="tabular-nums mt-4 text-xs text-[var(--ink-tertiary)]">
                本章节收录 {group.length} 张影像
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {group.map((photo) => {
                const ov = profile.photos[photo.id]
                return (
                  <PhotoFrame
                    key={photo.id}
                    photo={photo}
                    customImageUrl={ov?.customDataUrl}
                    customTitle={ov?.title}
                    customDate={ov?.date}
                    customLocation={ov?.location}
                    aspectClass="aspect-[4/5]"
                    showExifFooter
                    onSelect={onSelect}
                  />
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
