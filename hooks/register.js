// BleepLore for Claude Code. It changes only what the screen shows: Claude still reads your real words,
// and the saved conversation stays as it was. Nothing leaves your computer.
import { bleep, count, DEFAULTS, PACKS } from './bleep.js'

const MODES = {
  brunch: 'brunch words',
  emoji: 'brunchy emojis',
  puns: 'food puns',
  verse: 'King James verses',
  blur: 'a plain blur',
}
const LORES = Object.keys(PACKS).filter(k => !['brunch', 'emoji', 'pun'].includes(k))

const HELP = [
  '/bleeplore status: see whether it is on',
  '/bleeplore on, or off',
  '/bleeplore brunch, emoji, puns, verse or blur: choose the swap',
  '/bleeplore lore butter: words from a -Lore app (' + LORES.join(', ') + ')',
  '/bleeplore words one; two; three: your own words, with a semicolon between them',
  '/bleeplore words clear: remove your own words',
  '/bleeplore verse-safe on, or off: leave words that are also in scripture alone',
  '/bleeplore jar: your swear jar. /bleeplore jar empty: start over',
].join('\n')

let settings = null
async function load($) {
  settings ??= { ...DEFAULTS, ...((await $.store.get('settings')) ?? {}) }
  return settings
}
async function save($, change) {
  settings = { ...(await load($)), ...change }
  await $.store.set('settings', settings)
  $.ui.invalidate('ui.render')
}

function describe(s) {
  if (!s.on) return 'BleepLore is off. Turn it on with /bleeplore on'
  const mode = s.mode === 'lore' ? PACKS[s.pack].name : MODES[s.mode === 'pun' ? 'puns' : s.mode]
  return 'BleepLore is on, swapping in ' + mode + '. Verse-safe is ' + (s.verseSafe ? 'on' : 'off') + '. Your own words: ' + s.custom.length + '.'
}

async function run($, args) {
  const [first = '', ...others] = args.trim().split(/\s+/)
  const word = first.toLowerCase()
  const rest = args.trim().slice(first.length).trim()
  if (word === '' || word === 'status') return describe(await load($)) + '\n\n' + HELP
  if (word === 'on' || word === 'off') await save($, { on: word === 'on' })
  else if (word in MODES) await save($, { on: true, mode: word === 'puns' ? 'pun' : word })
  else if (word === 'lore' && LORES.includes(rest.toLowerCase())) await save($, { on: true, mode: 'lore', pack: rest.toLowerCase() })
  else if (word === 'verse-safe' && /^(on|off)$/i.test(rest)) await save($, { verseSafe: rest.toLowerCase() === 'on' })
  else if (word === 'words' && rest) {
    const custom = rest.toLowerCase() === 'clear' ? [] : [...new Set(rest.split(';').map(w => w.trim().toLowerCase()).filter(Boolean))]
    await save($, { custom })
  } else if (word === 'jar') {
    if (others[0]?.toLowerCase() === 'empty') await $.store.set('jar', 0)
    const jar = (await $.store.get('jar')) ?? 0
    return '🫙 Swear jar: ' + jar + (jar === 1 ? ' word.' : ' words.') + ' Only the number is saved, never the words.\n' + describe(await load($))
  } else return HELP
  return describe(await load($))
}

export function register(on) {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'bleeplore',
      description: 'Swap curse words on screen for something brunchier',
      argumentHint: '[status | on | off | brunch | emoji | puns | verse | blur | lore | words | jar]',
    })
    return next(e)
  })

  on('command.run', { command: 'bleeplore' }, async ($, e) => ({ text: await run($, e.args ?? ''), isTextDisplayOnly: true }))

  for (const component of ['AssistantMessage', 'UserMessage']) {
    on('ui.render', { component }, async ($, e, next) => {
      const text = bleep(e.props.text, await load($))
      return next(text === e.props.text ? e : { ...e, props: { ...e.props, text } })
    })
  }

  // The swear jar counts the prompts you type. The prompt itself goes on unchanged.
  on('prompt.submit', async ($, e, next) => {
    const s = await load($)
    const found = s.on && !e.command && ['composer', 'bridge', 'sdk'].includes(e.origin?.kind) ? count(e.text, s) : 0
    if (found > 0) {
      const jar = ((await $.store.get('jar')) ?? 0) + found
      await $.store.set('jar', jar)
      $.ui.toast('🫙 +' + found + ' in the swear jar (' + jar + ')')
    }
    return next(e)
  })
}
