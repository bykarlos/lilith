import { mkdirSync, writeFileSync, copyFileSync, existsSync, constants } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import { vestirCliente } from './eclipse.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
export function prepare(home) {
  const profile = join(home, 'profiles', 'lilith')
  const bundle = join(profile, 'node_modules', '@workhub', 'lilith')
  mkdirSync(bundle, { recursive: true, mode: 0o700 })
  const manifest = {
    name: 'lilith-community-profile', private: true, dependencies: {},
    dsh: { profile: { bundles: ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app', '@workhub/lilith'] } }
  }
  writeFileSync(join(profile, 'package.json'), JSON.stringify(manifest, null, 2))
  const settings = join(profile, 'cordis.patch.yml')
  if (!existsSync(settings)) writeFileSync(settings, '[]\n', {flag:'wx', mode:0o600})
  for (const file of ['index.js', 'package.json', 'cordis.patch.yml']) {
    copyFileSync(join(root, 'perfil', file), join(bundle, file))
  }
  vestirCliente(join(bundle, 'client.js'))
  // DSH 0.4.0-rc.1 creates this default workspace below documentsDirectory.
  const workspace = join(home, 'projects', 'deepseek-harness', 'default-workspace')
  if (existsSync(workspace)) return workspace
  mkdirSync(workspace, { recursive: true })
  for (const file of ['cart.mjs', 'cart.test.mjs']) {
    copyFileSync(join(root, 'examples', 'first-task', file), join(workspace, file), constants.COPYFILE_EXCL)
  }
  return workspace
}

if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const home = resolve(process.env.LILITH_COMMUNITY_HOME || join(homedir(), '.lilith-community'))
  const cwd = prepare(home)
  const cli = join(root, 'node_modules', '@deepseek-ai', 'dsh', 'lib', 'bin.js')
  if (!existsSync(cli)) throw new Error('Install dependencies with npm ci first.')
  const args = [cli, '--profile', 'lilith', '--port', '0']
  if (process.argv.includes('--no-open')) args.push('--no-open')
  console.log('Lilith Community · Eclipse\nStarter project:', cwd)
  const app = spawn(process.execPath, args, {
    cwd, stdio: 'inherit',
    env: { ...process.env, DSH_HOME: home, DSH_TELEMETRY_DISABLED: '1', LILITH_DOCUMENTOS: join(home, 'projects') }
  })
  for (const sig of ['SIGINT','SIGTERM']) process.once(sig, () => app.kill(sig))
  app.on('exit', code => { process.exitCode = code ?? 0 })
}
