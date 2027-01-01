<div align="center">

<img src="marca/icono-192.png" width="64" alt="Lilith">

# Lilith Community

**An open-source coding agent with a pixel-art workspace.**
Pick a folder. Ask for a change. Review the diff and the tests.

[**Windows app**](https://lilith.workhub.group/descargas/Lilith-1.1.0-instalar.exe) · [Linux AppImage](https://lilith.workhub.group/descargas/Lilith-1.1.0.AppImage) · [Try web chat](https://lilith.workhub.group/usage/chat) · [**Español**](README.es.md)

[![Lilith Eclipse workspace in Spanish, with the three starter actions](docs/workspace.png)](#try-the-broken-cart)

</div>

## Try the broken cart

Two teas and a cookie cost **625 cents**. The checkout charges **375**. Can your agent find the bug without changing the tests?

The Community launcher creates a tiny [sample project](examples/first-task) in a fresh workspace. Choose **Probar el carrito** to fill the composer. Check the folder and model, then press Send. Or paste this prompt in the sample folder.

> Run `node --test cart.test.mjs`. Explain the failure, fix only `cart.mjs`, and rerun all three tests. Show me the diff.

The starting point is two passing tests and one failure. The goal is three passing tests. You can also run the exercise yourself, offline, without a model.

## Run the open-source client

Install [Node.js 24.22.3+](https://nodejs.org/) with npm and Git. In a terminal run

```sh
git clone https://github.com/bykarlos/lilith.git
cd lilith
npm ci --ignore-scripts
npm start
```

The agent runs on your computer and opens a local browser tab. Keep the terminal open. Use Ctrl+C to stop it. If a tab doesn't open, use the local URL shown in the terminal and keep that link private.

The interface starts in Argentinian Spanish. After the upstream preview notice, select **Continuar**. Choose one of two routes.

| Start with Lilith | Bring your own provider |
| --- | --- |
| ![Lilith welcome screen](docs/welcome.png) | ![Provider settings](docs/models.png) |
| **Entrar a Lilith · Gratis** uses Workhub sign-in and Lilith Basic. The free plan has usage limits. | **Explorar y configurar mis modelos** opens the workspace. Go to **Más → Configuración → Modelos → Agregar proveedor de modelo**. Your provider's rates apply. |

## Which edition should I use?

- **Community** is the source in this repository. It combines [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) with Workhub's Eclipse theme, Spanish interface, model configuration and starter project. Run `npm test` to test the launcher.
- **Lilith Desktop** is Workhub's packaged app for Windows and Linux. The downloads above are the separate desktop distribution, version 1.1.0. Its features and setup differ from this source preview. [Get the latest official builds](https://lilith.workhub.group/usage/inicio).
- **Web chat** lets you try Lilith without installing software. To work in a local folder use Community or Desktop.

## What runs where?

The client can read files, edit code and run commands with the permissions you grant. Start in a disposable project. Check the folder, model and proposed changes. The selected model provider receives prompts and relevant context, which can include file contents and tool output.

Community uses `~/.lilith-community` for its own profile and starter workspace. Set `LILITH_COMMUNITY_HOME` to a new empty folder to try a clean setup. Hosted models, accounts, billing and infrastructure are separate services. [Security guide](SECURITY.md) · [MIT license](LICENSE) · [Third-party credits](THIRD_PARTY_NOTICES.md)

## Help improve the first five minutes

If Lilith helped you fix something, **star the repo** so you can find it again. If a step was confusing, [tell us where you got stuck](https://github.com/bykarlos/lilith/issues/new?template=onboarding.md). English and Spanish are welcome.

[Contribute](CONTRIBUTING.md) · [Releases](https://github.com/bykarlos/lilith/releases) · [Workhub](https://lilith.workhub.group/)
