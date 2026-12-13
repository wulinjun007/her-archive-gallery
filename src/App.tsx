import { useEffect, useMemo, useState } from 'react'
import {
  CalendarRange,
  Columns3,
  Film,
  Grid2x2,
  ImagePlus,
  Moon,
  Sun,
} from 'lucide-react'
import {
  ARCHIVE_PHOTOS,
  MOODS,
  MOOD_SWATCH,
  SCENARIOS,
  type ArchivePhoto,
  type MoodTone,
  type ScenarioKey,
  type WallMode,
} from './data/archive'
import { Lightbox } from './components/Lightbox'
import { MotionWall } from './components/MotionWall'
import { SwapVaultModal } from './components/SwapVaultModal'
import { WallViews } from './components/WallViews'
import {
  assetUrl,
  loadProfileOverride,
  saveProfileOverride,
  type SiteProfileOverride,
} from './lib/media'

const WALL_MODES: { id: WallMode; label: string; hint: string; icon: typeof Columns3 }[] = [
  { id: 'editorial', label: '杂志墙', hint: '错落呼吸构图', icon: Columns3 },
  { id: 'contact', label: '灯箱网格', hint: '胶片编号与参数', icon: Grid2x2 },
  { id: 'filmstrip', label: '胶片横卷', hint: '横向连续翻阅', icon: Film },
  { id: 'timeline', label: '年轮时间轴', hint: '年份信笺叙事', icon: CalendarRange },
]

export function App() {
  const [scenario, setScenario] = useState<ScenarioKey>('全部四季')
  const [mood, setMood] = useState<MoodTone>('全部色调')
  const [wallMode, setWallMode] = useState<WallMode>('editorial')
  const [darkroom, setDarkroom] = useState(false)
  const [activePhoto, setActivePhoto] = useState<ArchivePhoto | null>(null)
  const [vaultOpen, setVaultOpen] = useState(false)
  const [profile, setProfile] = useState<SiteProfileOverride>(() => loadProfileOverride())

  useEffect(() => {
    document.documentElement.dataset.theme = darkroom ? 'darkroom' : 'paper'
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', darkroom ? '#0E0E10' : '#FBFBF9')
    }
  }, [darkroom])

  const handleProfileUpdate = (next: SiteProfileOverride) => {
    setProfile(next)
    saveProfileOverride(next)
  }

  const filteredPhotos = useMemo(() => {
    return ARCHIVE_PHOTOS.filter((p) => {
      const okScenario = scenario === '全部四季' || p.scenario === scenario
      const okMood = mood === '全部色调' || p.mood === mood
      return okScenario && okMood
    })
  }, [scenario, mood])

  const heroPhoto = ARCHIVE_PHOTOS[2] // 2019 Lover-era warm golden portrait
  const heroOverride = profile.photos[heroPhoto.id]

  return (
    <div className="min-h-screen">
      {/* Apple-style Translucent Sticky Navigation */}
      <header className="apple-nav-blur sticky top-0 z-40 border-b border-[var(--hairline)]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-[17px] tracking-tight text-[var(--ink-primary)]">
              {profile.herName}
            </span>
            <span className="hidden text-[11px] text-[var(--ink-tertiary)] sm:inline">
              · 私人影集
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#motion-wall"
              className="hidden rounded-full px-3 py-1.5 text-xs text-[var(--ink-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] sm:inline-block"
            >
              声影动态
            </a>
            <button
              type="button"
              onClick={() => setVaultOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              换上她的照片
            </button>
            <button
              type="button"
              onClick={() => setDarkroom((d) => !d)}
              aria-label={darkroom ? '切换日光纸张模式' : '切换暗房观影模式'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              {darkroom ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        {/* Asymmetric Apple Editorial Opening */}
        <section className="grid items-center gap-10 border-b border-[var(--hairline)] pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[var(--accent)]">
              {profile.anniversaryLabel}
            </p>
            <h1 className="font-editorial mt-4 text-[clamp(2.2rem,4.8vw,3.85rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)]">
              把你的每一种现场，
              <br />
              装进同一座四季房间。
            </h1>
            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
              {profile.dedicationLine}
            </p>

            {/* Quick Stats without SaaS hype */}
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--hairline)] pt-6">
              <div>
                <dt className="text-[11px] text-[var(--ink-tertiary)]">覆盖场景</dt>
                <dd className="tabular-nums font-editorial mt-1 text-2xl text-[var(--ink-primary)]">
                  6 类
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--ink-tertiary)]">照片墙形态</dt>
                <dd className="tabular-nums font-editorial mt-1 text-2xl text-[var(--ink-primary)]">
                  4 种
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--ink-tertiary)]">馆藏帧数</dt>
                <dd className="tabular-nums font-editorial mt-1 text-2xl text-[var(--ink-primary)]">
                  {ARCHIVE_PHOTOS.length} + 4
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <button
              type="button"
              onClick={() => setActivePhoto(heroPhoto)}
              className="group relative block w-full overflow-hidden rounded-[24px] border border-[var(--hairline)] text-left"
              style={{
                aspectRatio: String(heroPhoto.aspectRatio),
                backgroundColor: heroPhoto.dominantHex,
                boxShadow: 'var(--shadow-frame)',
              }}
            >
              <img
                src={heroOverride?.customDataUrl || assetUrl(heroPhoto.src1280)}
                alt={`${heroOverride?.title || heroPhoto.title} — 封面占位影像`}
                fetchPriority="high"
                className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6 text-white">
                <p className="tabular-nums text-[11px] tracking-widest text-white/75">
                  卷首定格 · {heroPhoto.date}
                </p>
                <p className="font-editorial mt-1 text-xl">
                  {heroOverride?.title || heroPhoto.title}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Control Bar: Scenarios + Wall Modes + Color Temperature */}
        <section className="sticky top-14 z-30 -mx-5 border-b border-[var(--hairline)] bg-[var(--bg-page)]/92 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Scenario Filter */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              {SCENARIOS.map((s) => {
                const active = scenario === s
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScenario(s)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-page)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {s}
                  </button>
                )
              })}
            </div>

            {/* 4 Photo-Wall Layout Modes */}
            <div className="flex flex-wrap items-center gap-1.5">
              {WALL_MODES.map((m) => {
                const Icon = m.icon
                const active = wallMode === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setWallMode(m.id)}
                    title={m.hint}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                        : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {m.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mood / Color-Temperature Filter */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-3">
            <span className="text-[11px] text-[var(--ink-tertiary)]">色温情绪：</span>
            {MOODS.map((m) => {
              const active = mood === m
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(m)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] transition ${
                    active
                      ? 'bg-[var(--bg-elevated)] font-medium text-[var(--ink-primary)] ring-1 ring-[var(--hairline-strong)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {m !== '全部色调' && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: MOOD_SWATCH[m] }}
                    />
                  )}
                  {m}
                </button>
              )
            })}
            <span className="tabular-nums ml-auto text-[11px] text-[var(--ink-tertiary)]">
              当前显示 {filteredPhotos.length} / {ARCHIVE_PHOTOS.length} 帧
            </span>
          </div>
        </section>

        {/* Active Photo Wall */}
        <section className="mt-10">
          <WallViews
            mode={wallMode}
            photos={filteredPhotos}
            profile={profile}
            onSelect={(p) => setActivePhoto(p)}
          />
        </section>

        {/* Motion & Video Wall */}
        <MotionWall />
      </main>

      <footer className="border-t border-[var(--hairline)] bg-[var(--bg-elevated)]/60 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 text-xs text-[var(--ink-secondary)] sm:flex-row sm:items-center sm:px-8">
          <p>
            注：在尚未置入私人照片前，全站当前使用 Wikimedia Commons 公开 Creative Commons 授权之 Taylor Swift 舞台与肖像影像作为角色占位，点击任意照片可在灯箱底部查看对应授权来源。
          </p>
          <button
            type="button"
            onClick={() => setVaultOpen(true)}
            className="shrink-0 text-left font-medium text-[var(--accent)] hover:underline"
          >
            打开本地私密替换工具 →
          </button>
        </div>
      </footer>

      <Lightbox
        photo={activePhoto}
        photos={filteredPhotos}
        profile={profile}
        onClose={() => setActivePhoto(null)}
        onNavigate={(p) => setActivePhoto(p)}
      />

      <SwapVaultModal
        open={vaultOpen}
        photos={ARCHIVE_PHOTOS}
        profile={profile}
        onUpdate={handleProfileUpdate}
        onClose={() => setVaultOpen(false)}
      />
    </div>
  )
}

export default App
