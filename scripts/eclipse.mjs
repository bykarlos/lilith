// El cliente se sirve desde el perfil instalado. Empaquetar el fondo y el CSS en
// el mismo módulo mantiene el funcionamiento sin conexión y la huella de actualización.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

export function vestirCliente(destino) {
  const leer = ruta => readFileSync(new URL(ruta, import.meta.url))
  const cliente = leer('../perfil/client.js').toString()
  const css = leer('./eclipse.css').toString()
  const dibujo = leer('../marca/eclipse.webp').toString('base64')
  const marca = "'' /* ECLIPSE */"
  if (!cliente.includes(marca) || !css.includes('FONDO_WEBP')) throw new Error('Falta el fondo de Eclipse')
  const estilo = css.replace('FONDO_WEBP', () => 'data:image/webp;base64,' + dibujo)
  writeFileSync(destino, cliente.replace(marca, () => JSON.stringify(estilo)))
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) vestirCliente(process.argv[2])
