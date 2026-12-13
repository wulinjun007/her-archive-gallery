export function assetUrl(relativePath: string): string {
  if (!relativePath) return ''
  if (/^(blob:|data:|https?:\/\/)/.test(relativePath)) return relativePath
  const base = import.meta.env.BASE_URL || './'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = relativePath.replace(/^\/+/, '')
  return `${cleanBase}${cleanPath}`
}

export interface SiteProfileOverride {
  herName: string
  dedicationLine: string
  anniversaryLabel: string
  photos: Record<
    string,
    {
      customDataUrl?: string
      title?: string
      note?: string
      location?: string
      date?: string
    }
  >
}

export const DEFAULT_PROFILE: SiteProfileOverride = {
  herName: '她的四季',
  dedicationLine: '从早安时的日光到散场后的晚风，把你走过的每一种现场留在同一座房间里。',
  anniversaryLabel: '私人影像志 · 公开形象暂代（可本地一键替换为她的真实照片）',
  photos: {},
}

const STORAGE_KEY = 'her_archive_profile_v1'

export function loadProfileOverride(): SiteProfileOverride {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw) as Partial<SiteProfileOverride>
    return {
      herName: parsed.herName || DEFAULT_PROFILE.herName,
      dedicationLine: parsed.dedicationLine || DEFAULT_PROFILE.dedicationLine,
      anniversaryLabel: parsed.anniversaryLabel || DEFAULT_PROFILE.anniversaryLabel,
      photos: parsed.photos || {},
    }
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveProfileOverride(profile: SiteProfileOverride): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  } catch {
    // Ignore quota errors cleanly
  }
}
