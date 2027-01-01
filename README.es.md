<div align="center">

<img src="marca/icono-192.png" width="64" alt="Lilith">

# Lilith Community

**Un agente de código abierto para programar desde tu computadora.**
Elegí una carpeta, pedile un cambio y revisá el resultado.

[**Descargar para Windows**](https://lilith.workhub.group/descargas/Lilith-1.1.0-instalar.exe) · [Linux AppImage](https://lilith.workhub.group/descargas/Lilith-1.1.0.AppImage) · [Probar el chat web](https://lilith.workhub.group/usage/chat) · [English](README.md)

![Eclipse, el espacio de trabajo de Lilith](docs/workspace.png)

</div>

## ¿Por qué el carrito cobra de menos?

Dos tés y una galletita cuestan **625 centavos**. El carrito cobra **375**. Tu primera tarea es encontrar el error y arreglarlo sin tocar las pruebas.

Al arrancar Community por primera vez, Lilith copia el [ejemplo](examples/first-task) en una carpeta aparte. Tocá **Probar el carrito** para preparar el mensaje, revisá la carpeta y el modelo, y apretá Enviar.

![Pedido de ejemplo listo para revisar](docs/cart.png)

También podés abrir la carpeta del ejemplo y pedirle lo siguiente.

> Corré `node --test cart.test.mjs`. Explicame por qué falla, corregí sólo `cart.mjs` y volvé a correr las tres pruebas. Mostrame los cambios.

Al principio pasan dos pruebas y falla una. El objetivo es que pasen las tres. Podés hacer el ejercicio a mano, sin conexión ni cuenta.

## Cómo correr la versión abierta

Instalá [Node.js 24.22.3+](https://nodejs.org/) con npm y Git. Abrí una terminal y ejecutá

```sh
git clone https://github.com/bykarlos/lilith.git
cd lilith
npm ci --ignore-scripts
npm start
```

Se abre una pestaña local. Dejá la terminal abierta mientras trabajás. Si el navegador no se abre, usá la dirección local que aparece en la terminal. Guardala en privado porque contiene una llave de sesión. Para cerrar el agente, presioná Ctrl+C.

Aceptá el aviso de versión preliminar con **Continuar** y elegí cómo empezar.

| Usar Lilith Basic | Usar otro proveedor |
| --- | --- |
| ![Bienvenida](docs/welcome.png) | ![Configuración de modelos](docs/models.png) |
| Tocá **Entrar a Lilith · Gratis** e iniciá sesión. El plan gratuito tiene topes de uso. | Tocá **Explorar y configurar mis modelos**. Entrá en **Más → Configuración → Modelos → Agregar proveedor de modelo**. Se aplican las tarifas de tu proveedor. |

## Qué incluye cada versión

- **Community** es el código de este repositorio. Combina [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) con la interfaz Eclipse, español rioplatense, configuración de modelos y un ejercicio de inicio. Podés verificar el proyecto con `npm test`.
- **Lilith Desktop** es la aplicación de Workhub para Windows y Linux. Los enlaces de arriba descargan la versión 1.1.0 de escritorio, que tiene funciones y configuración propias. [Descargas oficiales actualizadas](https://lilith.workhub.group/usage/inicio).
- **Chat web** sirve para probar Lilith desde el navegador. Para trabajar con una carpeta de tu computadora usá Community o Desktop.

## Tus archivos y tus permisos

Lilith puede leer y modificar archivos y ejecutar comandos con los permisos que le des. Empezá en una carpeta de prueba. El proveedor elegido recibe tu pedido y el contexto necesario para responder, que puede incluir fragmentos de archivos y resultados de comandos.

Community guarda sus ajustes y ejemplo en `~/.lilith-community`. Para probar desde cero, asigná una carpeta vacía a `LILITH_COMMUNITY_HOME`. Las cuentas, los modelos alojados, los cobros y la infraestructura de Workhub se gestionan por separado.

Si Lilith te ayudó, **dejale una estrella**. Si te trabaste, [contanos en qué paso](https://github.com/bykarlos/lilith/issues/new?template=onboarding.md). Podés escribir en castellano.

[Cómo colaborar](CONTRIBUTING.md) · [Seguridad](SECURITY.md) · [Licencia MIT](LICENSE) · [Créditos](THIRD_PARTY_NOTICES.md)
