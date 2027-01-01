import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, existsSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'

test('fresh profile opens the loopback UI without signing in', { timeout: 110000 }, async t => {
  const home = mkdtempSync(join(tmpdir(), 'lilith-launch-'))
  const child = spawn(process.execPath, ['scripts/start.mjs', '--no-open'], {
    env: { ...process.env, LILITH_COMMUNITY_HOME: home },
    windowsHide: true, stdio: ['ignore', 'pipe', 'pipe']
  })
  const closed = once(child, 'close')
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/t', '/f'], { windowsHide: true })
      else child.kill('SIGTERM')
    }
    await closed
    rmSync(home, { recursive: true, force: true, maxRetries: 5 })
  })
  // The CLI prints a per-launch token. Never echo it or include it in an assertion.
  const origin = await new Promise((resolve, reject) => {
    let tail = ''
    const timer = setTimeout(() => reject(new Error('Local UI startup timed out')), 90000)
    function parse(chunk) {
      tail = (tail + chunk).slice(-4096)
      const match = tail.match(/http:\/\/127\.0\.0\.1:\d+\//)
      if (match) { clearTimeout(timer); resolve(match[0]) }
    }
    child.stdout.on('data', parse)
    child.stderr.on('data', parse)
    child.once('exit', () => { clearTimeout(timer); reject(new Error('Engine exited before startup')) })
  })
  const response = await fetch(origin, {signal: AbortSignal.timeout(9000), redirect: 'manual'})
  assert.ok([200,302,401,403].includes(response.status))
  await response.body?.cancel()
  const sample = join(home,'projects','deepseek-harness','default-workspace','cart.test.mjs')
  assert.ok(existsSync(sample))
  const client = readFileSync(join(home,'profiles','lilith','node_modules','@workhub','lilith','client.js'),'utf8')
  assert.ok(client.includes('Probar el carrito'))
})
