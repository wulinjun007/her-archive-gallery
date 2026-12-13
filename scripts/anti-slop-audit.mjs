#!/usr/bin/env node
/**
 * Automated Anti-AI-Slop Linter (inspired by pbakaus/impeccable & Leonxlnx/taste-skill)
 * Checks src/ and index.html for visual/copy/accessibility/architecture AI slop signatures.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const TARGET_DIRS = ['src', 'index.html']

function collectFiles(entry) {
  const full = path.join(ROOT, entry)
  if (!fs.existsSync(full)) return []
  const stat = fs.statSync(full)
  if (stat.isFile()) return [full]
  const out = []
  for (const item of fs.readdirSync(full)) {
    out.push(...collectFiles(path.join(entry, item)))
  }
  return out
}

const files = TARGET_DIRS.flatMap(collectFiles).filter((f) => /\.(tsx?|css|html)$/.test(f))

const RULES = [
  {
    id: 'banned-indigo-palette',
    severity: 'error',
    desc: 'Banned default Tailwind indigo/purple AI-slop palette (#6366f1, #4f46e5, from-indigo-, from-purple-, to-cyan-)',
    regex: /(#6366f1|#4f46e5|#8b5cf6|from-indigo-|to-purple-|from-purple-|via-indigo-|to-cyan-)/i,
  },
  {
    id: 'decorative-emoji',
    severity: 'error',
    desc: 'Decorative emoji in UI chrome (✨, 🚀, 🔥, 💎, 🎉, 💡)',
    regex: /[✨🚀🔥💎🎉💡💖🌟🤖]/u,
  },
  {
    id: 'saas-cliche-copy',
    severity: 'error',
    desc: 'SaaS/AI cliché filler copy in EN or ZH ("10x faster", "99.9% uptime", "一站式", "极致体验", "赋能", "打造")',
    regex: /(10x faster|99\.9% uptime|Feature One|Lorem ipsum|Revolutionize|Unlock the power|AI-powered magic|一站式|极致体验|智能赋能|全面升级|完美呈现)/i,
  },
  {
    id: 'pulse-status-dot',
    severity: 'error',
    desc: 'Decorative animate-bounce or animate-pulse status-dot cliché',
    regex: /\b(animate-bounce|animate-pulse)\b/,
  },
  {
    id: 'generic-inter-font',
    severity: 'error',
    desc: 'Hardcoded Space Grotesk or Inter-only slop font override',
    regex: /['"]Space Grotesk['"]/,
  },
  {
    id: 'img-missing-alt',
    severity: 'error',
    desc: '<img> tag missing alt attribute',
    checkFile(content) {
      const hits = []
      const tags = content.match(/<img\b[^>]*>/g) || []
      for (const tag of tags) {
        if (!/\balt=/.test(tag)) hits.push(tag.slice(0, 80))
      }
      return hits
    },
  },
  {
    id: 'reduced-motion-support',
    severity: 'error',
    desc: 'CSS must explicitly support @media (prefers-reduced-motion: reduce)',
    checkCorpus(allCss) {
      return /prefers-reduced-motion:\s*reduce/.test(allCss) ? [] : ['Missing @media (prefers-reduced-motion: reduce) rule in CSS']
    },
  },
  {
    id: 'external-unverified-image',
    severity: 'error',
    desc: 'No unverified external stock image URLs (unsplash/pexels/picsum) allowed — use local curated assets',
    regex: /(images\.unsplash\.com|images\.pexels\.com|picsum\.photos)/i,
  },
]

const violations = []
let cssCorpus = ''

for (const file of files) {
  const rel = path.relative(ROOT, file)
  const content = fs.readFileSync(file, 'utf8')
  if (file.endsWith('.css')) cssCorpus += '\n' + content

  for (const rule of RULES) {
    if (rule.regex) {
      const lines = content.split('\n')
      lines.forEach((line, idx) => {
        if (rule.regex.test(line)) {
          violations.push({ file: rel, line: idx + 1, id: rule.id, desc: rule.desc, snippet: line.trim().slice(0, 100) })
        }
      })
    } else if (rule.checkFile) {
      for (const hit of rule.checkFile(content)) {
        violations.push({ file: rel, line: 0, id: rule.id, desc: rule.desc, snippet: hit })
      }
    }
  }
}

for (const rule of RULES) {
  if (rule.checkCorpus) {
    for (const msg of rule.checkCorpus(cssCorpus)) {
      violations.push({ file: 'src/**/*.css', line: 0, id: rule.id, desc: rule.desc, snippet: msg })
    }
  }
}

const score = Math.max(0, 100 - violations.length * 10)
console.log(`Anti-AI-Slop Audit Report | Files scanned: ${files.length} | Score: ${score}/100 | Violations: ${violations.length}`)
for (const v of violations) {
  console.error(`  [FAIL] ${v.id} (${v.file}:${v.line}) -> ${v.desc}\n         ${v.snippet}`)
}
if (violations.length > 0) process.exit(1)
console.log('  [PASS] Zero AI-slop signatures detected.')
