// Finds curse words in a message and swaps them. Plain functions, without any Claude Code calls.
import { GRACE_BLUR_WORDS, GRACE_BLUR_SCRIPTURE, GRACE_BLUR_SAFE } from './words.js'
import { PACKS } from './swaps.js'
import { THEMES } from './verses.js'

export const DEFAULTS = { on: true, mode: 'brunch', pack: 'butter', verseSafe: true, custom: [] }

const escape = w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Listed words also match when a letter is stretched out. Own words match as typed.
const stretchy = w => w.replace(/(.)\1*/gu, run => (run.length > 1 ? run[0] + '{2,}' : run + '+'))
// Squeezes a stretched word back to normal, so the safe-word check still works
const squeeze = w => w.replace(/(.)\1{2,}/giu, '$1$1')

function matcher(s) {
  const words = [...GRACE_BLUR_WORDS.map(stretchy), ...s.custom.map(escape)]
  if (!s.verseSafe) words.push(...GRACE_BLUR_SCRIPTURE.map(stretchy))
  // Letter checks instead of \b, so words with accents and other alphabets work too
  return new RegExp('(?<![\\p{L}\\p{N}_])(?:' + words.join('|') + ')\\p{L}*(?![\\p{L}\\p{N}_])', 'giu')
}

function isCurse(word, s) {
  // Without a letter repeated three times or more, only the normal spelling counts ("shiitake" is dinner)
  if (!/(.)\1\1/iu.test(word) && ![...GRACE_BLUR_WORDS, ...GRACE_BLUR_SCRIPTURE, ...s.custom].some(w => word.toLowerCase().startsWith(w))) return false
  if (GRACE_BLUR_SAFE.test(word) || GRACE_BLUR_SAFE.test(squeeze(word))) return false
  return !/^he+ll/i.test(word) || /^he+l{2,}(s|ish|fire|hole)?$/i.test(word)
}

// The same word in the same spot always gets the same swap, so a redraw doesn't shuffle the words
function pick(list, seed) {
  let h = 7
  for (const c of seed) h = (h * 31 + c.codePointAt(0)) >>> 0
  return list[h % list.length]
}

function matchCase(word, swap) {
  if (word.length > 1 && word === word.toUpperCase()) return swap.toUpperCase()
  if (word[0] !== word[0].toLowerCase()) return swap[0].toUpperCase() + swap.slice(1)
  return swap
}

function verseFor(text, at, word) {
  const before = text.slice(0, at).split(/\s+/).slice(-7).join(' ')
  const after = text.slice(at + word.length).split(/\s+/).slice(0, 7).join(' ')
  const near = (' ' + before + ' | ' + after + ' ').toLowerCase()
  const fits = Object.entries(THEMES)
    .filter(([name, t]) => name !== 'any' && t.cues.some(c => near.includes(c)))
    .flatMap(([, t]) => t.verses)
  const [verse, ref] = pick(fits.length ? fits : THEMES.any.verses, word + at)
  return '\u201C' + verse + '\u201D (' + ref + ')'
}

function swapFor(text, at, word, s) {
  if (s.mode === 'blur') return '\u2592'.repeat([...word].length)
  if (s.mode === 'verse') return verseFor(text, at, word)
  const pack = PACKS[s.mode === 'lore' ? s.pack : s.mode] ?? PACKS.brunch
  const swap = pick(pack.words[word[0].toLowerCase()] ?? pack.words['*'], word + at)
  return s.mode === 'emoji' ? swap : matchCase(word, swap)
}

// Code blocks, inline code and web addresses stay as they are, so nothing you copy is broken
const KEEP = /(^ {0,3}(`{3,}|~{3,})[\s\S]*?(?:^ {0,3}\2[`~]*[ \t]*$|$(?![\s\S]))|(?<!`)(`+)(?!`)[\s\S]*?[^`]\3(?!`)|https?:\/\/[^\s)>\]]+)/gm

export function bleep(text, s) {
  if (!s.on) return text
  const re = matcher(s)
  const swap = (from, to) => text.slice(from, to).replace(re, (word, at) => (isCurse(word, s) ? swapFor(text, from + at, word, s) : word))
  let out = ''
  let last = 0
  for (const m of text.matchAll(KEEP)) {
    out += swap(last, m.index) + m[0]
    last = m.index + m[0].length
  }
  return out + swap(last, text.length)
}

export function count(text, s) {
  return [...text.matchAll(matcher(s))].filter(m => isCurse(m[0], s)).length
}

export { PACKS }
