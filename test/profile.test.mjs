import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { prepare } from '../scripts/start.mjs'

test('Eclipse embeds its artwork and leaves local settings and work intact', t => {
  const home = mkdtempSync(join(tmpdir(), 'lilith-community-'))
  t.after(() => rmSync(home,{ recursive: true, force: true }))
  const workspace = prepare(home)
  assert.equal(workspace, join(home, 'projects', 'deepseek-harness', 'default-workspace'))
  const profile = join(home, 'profiles', 'lilith')
  const bundle = join(profile, 'node_modules', '@workhub', 'lilith')
  const read = path => readFileSync(path, 'utf8')
  assert.match(read(join(bundle, 'client.js')), /data:image\/webp;base64,/)
  assert.ok(read(join(workspace, 'cart.test.mjs')).includes('625'))
  const settings = join(profile, 'cordis.patch.yml')
  writeFileSync(settings, '# my settings\n[]')
  writeFileSync(join(workspace,'cart.mjs'), 'my work')
  prepare(home)
  assert.equal(read(settings), '# my settings\n[]')
  assert.equal(read(join(workspace,'cart.mjs')), 'my work')
})

test('default account is Lilith Basic and model settings are available', () => {
  const config = readFileSync(new URL('../perfil/cordis.patch.yml', import.meta.url),'utf8')
  assert.match(config, /name: '@workhub\/lilith'/)
  assert.doesNotMatch(config, /- id: plugin-manager\s+disabled: true/)
  assert.match(config, /model: lilith\s/)
  assert.match(config, /https:\/\/lilith\.workhub\.group\/anthropic/)
  assert.doesNotMatch(config, /ui-settings-models\s+disabled: true|apiKey:|LILITH_ORIGEN/)
})
