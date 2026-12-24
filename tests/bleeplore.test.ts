import { expect, test } from 'claude-code/testing'
import { bleep, count, DEFAULTS, PACKS } from '../hooks/bleep.js'
import { GRACE_BLUR_WORDS } from '../hooks/words.js'

const W = GRACE_BLUR_WORDS[1] // a stem from the list, so tests don't spell one out
const lower = (t: string) => t.toLowerCase()

test('swaps each listed word and its endings, in every mode', () => {
  for (const w of GRACE_BLUR_WORDS)
    for (const mode of ['brunch', 'emoji', 'pun', 'verse', 'blur', 'lore'])
      for (const t of [w, w.toUpperCase(), w + 's'])
        expect(lower(bleep('Oh ' + t + ', really', { ...DEFAULTS, mode })).includes(w)).toBe(false)
})
test('leaves ordinary words, code and links alone', () => {
  for (const t of ['class assert assignment assess hello cocktail peacock dickens shiitake', 'run `' + W + '` now', '```\n' + W + '\n```', '~~~js\n' + W, 'https://x.test/' + W + '?a=1'])
    expect(bleep(t, DEFAULTS)).toBe(t)
})
test('swaps around code', () => {
  const out = bleep(W + ' `' + W + '` ' + W, DEFAULTS)
  expect(out.split(W).length).toBe(2)
  expect(out.includes('`' + W + '`')).toBe(true)
})
test('same text gives the same swap, and off means off', () => {
  expect(bleep('a ' + W, DEFAULTS)).toBe(bleep('a ' + W, DEFAULTS))
  expect(bleep('a ' + W + ' b', DEFAULTS).startsWith(bleep('a ' + W, DEFAULTS))).toBe(true)
  expect(bleep(W, { ...DEFAULTS, on: false })).toBe(W)
})
test('own words work with accents, and verse-safe can be turned off', () => {
  expect(bleep('ay útil', { ...DEFAULTS, custom: ['útil'] }).includes('útil')).toBe(false)
  expect(count('what the hell', DEFAULTS)).toBe(0)
  expect(count('what the hell, hello', { ...DEFAULTS, verseSafe: false })).toBe(1)
})
test('catches stretched-out spellings, not ordinary words', () => {
  expect(count('what the heeeeeeellllllll', { ...DEFAULTS, verseSafe: false })).toBe(1)
  expect(count(W.replace('i', 'iiiii') + ' ' + W + 'tttt', DEFAULTS)).toBe(2)
  expect(count('hello hellooooo heel heels helmet assess asset as class crape cocky', { ...DEFAULTS, verseSafe: false })).toBe(0)
})
test('the screen changes, the command and the jar work', async ($, on) => {
  const store: Record<string, unknown> = {}
  let sent = ''
  on('store.get', (_: any, e: any) => store[e.key])
  on('store.set', (_: any, e: any) => { store[e.key] = e.value })
  on('ui.toast', () => undefined)
  on('ui.invalidate', () => undefined)
  on('prompt.submit', (_: any, e: any) => { sent = e.text; return { text: e.text } })
  const drawn: string[] = []
  on('ui.render', (_: any, e: any) => { drawn.push(e.props.text); return null })

  const run = (args: string) => $.command.run({ command: 'bleeplore', args })
  await $.ui.render({ component: 'AssistantMessage', surface: 'terminal', props: { text: 'Oh ' + W, isFirstOfReply: true } } as any)
  expect(drawn.at(-1)!.startsWith('Oh ')).toBe(true)
  expect(drawn.at(-1)!.includes(W)).toBe(false)

  await $.prompt.submit({ text: 'well ' + W, origin: { kind: 'composer' } } as any)
  expect(sent).toBe('well ' + W)
  expect((await run('jar')).text!.includes('1 word.')).toBe(true)
  expect((await run('jar')).text!.includes('BleepLore is on')).toBe(true)
  expect((await run('status')).text!.includes('BleepLore is on')).toBe(true)
  expect((await run('puns')).text!.includes('food puns')).toBe(true)
  expect((await run('lore bone')).text!.includes('BoneLore')).toBe(true)
  expect((await run('words One; two ;')).text!.includes('own words: 2')).toBe(true)
  expect((await run('words clear')).text!.includes('own words: 0')).toBe(true)
  expect((await run('off')).text!.includes('is off')).toBe(true)
  await $.ui.render({ component: 'UserMessage', surface: 'terminal', props: { text: W, origin: { kind: 'composer' }, isExpanded: false } } as any)
  expect(drawn.at(-1)).toBe(W)
  expect(Object.keys(PACKS).includes('holiday')).toBe(false)
})
