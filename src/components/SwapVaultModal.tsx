import { useState } from 'react'
import { Download, ImagePlus, RotateCcw, X } from 'lucide-react'
import type { ArchivePhoto } from '../data/archive'
import type { SiteProfileOverride } from '../lib/media'
import { DEFAULT_PROFILE, assetUrl } from '../lib/media'

interface SwapVaultModalProps {
  open: boolean
  photos: ArchivePhoto[]
  profile: SiteProfileOverride
  onUpdate: (next: SiteProfileOverride) => void
  onClose: () => void
}

export function SwapVaultModal({
  open,
  photos,
  profile,
  onUpdate,
  onClose,
}: SwapVaultModalProps) {
  const [selectedId, setSelectedId] = useState<string>(photos[0]?.id || '')
  if (!open) return null

  const activePhoto = photos.find((p) => p.id === selectedId) || photos[0]
  const activeOv = profile.photos[activePhoto.id] || {}

  const handleFilePick = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = String(reader.result || '')
      onUpdate({
        ...profile,
        photos: {
          ...profile.photos,
          [activePhoto.id]: {
            ...activeOv,
            customDataUrl: dataUrl,
          },
        },
      })
    }
    reader.readAsDataURL(file)
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'her-archive-override.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-[var(--hairline-strong)] bg-[var(--bg-page)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-[var(--accent)] uppercase">
              Local-Only Private Vault
            </p>
            <h2 className="font-editorial mt-1 text-2xl text-[var(--ink-primary)]">
              本地私密替换为她的真实照片
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              所有文件仅在你的浏览器本地内存与 localStorage 中生效，绝不上传至任何服务器。
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭替换面板"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Site Dedication Identity */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs">
            <span className="text-[var(--ink-secondary)]">展览名称 / 她的名字</span>
            <input
              type="text"
              value={profile.herName}
              onChange={(e) => onUpdate({ ...profile, herName: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--ink-primary)]"
            />
          </label>
          <label className="block text-xs">
            <span className="text-[var(--ink-secondary)]">副标题 / 纪念日标签</span>
            <input
              type="text"
              value={profile.anniversaryLabel}
              onChange={(e) => onUpdate({ ...profile, anniversaryLabel: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--ink-primary)]"
            />
          </label>
        </div>
        <label className="mt-4 block text-xs">
          <span className="text-[var(--ink-secondary)]">卷首寄语</span>
          <textarea
            rows={2}
            value={profile.dedicationLine}
            onChange={(e) => onUpdate({ ...profile, dedicationLine: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--ink-primary)]"
          />
        </label>

        {/* Per-photo slot swap */}
        <div className="mt-6 border-t border-[var(--hairline)] pt-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex-1 text-xs">
              <span className="text-[var(--ink-secondary)]">选择要替换的占位图槽位</span>
              <select
                value={activePhoto.id}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--ink-primary)]"
              >
                {photos.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{String(p.index).padStart(2, '0')} [{p.scenario}] {profile.photos[p.id]?.title || p.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium text-[var(--bg-page)] sm:mt-5">
              <ImagePlus className="h-3.5 w-3.5" />
              选择本地照片覆盖此槽位
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFilePick(e.target.files?.[0])}
              />
            </label>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-[120px_1fr]">
            <img
              src={activeOv.customDataUrl || assetUrl(activePhoto.src640)}
              alt={activeOv.title || activePhoto.title}
              className="h-32 w-28 rounded-xl border border-[var(--hairline)] object-cover"
            />
            <div className="space-y-3">
              <input
                type="text"
                placeholder="自定义标题"
                value={activeOv.title ?? activePhoto.title}
                onChange={(e) =>
                  onUpdate({
                    ...profile,
                    photos: {
                      ...profile.photos,
                      [activePhoto.id]: { ...activeOv, title: e.target.value },
                    },
                  })
                }
                className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm text-[var(--ink-primary)]"
              />
              <textarea
                rows={2}
                placeholder="写给这张照片的话"
                value={activeOv.note ?? activePhoto.note}
                onChange={(e) =>
                  onUpdate({
                    ...profile,
                    photos: {
                      ...profile.photos,
                      [activePhoto.id]: { ...activeOv, note: e.target.value },
                    },
                  })
                }
                className="w-full rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm text-[var(--ink-primary)]"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
          <button
            type="button"
            onClick={() => onUpdate(DEFAULT_PROFILE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-3.5 py-1.5 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            恢复默认占位影像
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-4 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
          >
            <Download className="h-3.5 w-3.5" />
            导出本地配置 JSON
          </button>
        </div>
      </div>
    </div>
  )
}
