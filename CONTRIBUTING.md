# Contributing

Thanks for helping with HAX The Desktop. It runs [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs) inside Electron, so people can build HAX sites on their own computer without setting up a server.

New to HAX development? Start with the [developer onboarding guide](https://github.com/haxtheweb/issues/blob/master/CONTRIBUTING.md), which covers the whole ecosystem. This file covers this repository.

## Where to ask and report

- Bugs and ideas: the [unified issue queue](https://github.com/haxtheweb/issues/issues), not this repository.
- Questions: [Discord](https://discord.gg/aCGxmRHEJP).
- Security problems: never in a public issue. Follow [SECURITY.md](SECURITY.md).
- Everyone taking part follows the [Code of Conduct](https://github.com/haxtheweb/.github/blob/main/CODE_OF_CONDUCT.md).

Changes to HAXcms itself (editing, sites, themes, its API) belong in haxcms-nodejs. This repository holds the app window, starting and stopping the server, and packaging.

## Set up

You need git and Node.js 22.13 or newer (26, the latest LTS, is what CI runs).

```bash
git clone https://github.com/haxtheweb/haxcms-desktop.git
cd haxcms-desktop
npm install
npm start
```

The app keeps its sites in `_sites` in your home directory, the same place haxcms-nodejs and an installed copy of the app use.

That runs the released haxcms-nodejs. CI tests against its `main` branch; to do the same, see [Testing against haxcms-nodejs main](README.md#testing-against-haxcms-nodejs-main).

## Test

```bash
npm test
```

This builds the app and checks its server from end to end without opening a window. If you changed the window, startup, quitting or packaging, test the packaged app too:

```bash
npm run package
npm run test:app   # Linux without a display: xvfb-run -a npm run test:app
```

## Good to know

- `dist/src/` is built from `src/` by `npm run build`. Edit `src/`.
- Installers are built on the system they are for, so you can only make the ones for yours. Every pull request builds all of them and attaches them to its `build` run, which is how to try a change on another system.
- The local server has no sign-in. It must keep listening on `127.0.0.1` only and refusing writes from other origins.
- Maintainers cut releases: [docs/RELEASING.md](docs/RELEASING.md).

## Opening a pull request

1. Fork the repository and branch from `master`.
2. Keep the change to one topic, with a title like `[haxcms-desktop] What changed`.
3. In the description, say what changed and why, how you tested it, and link the issue it belongs to by full URL. Put `fixes` keywords and `@mentions` there, not in commit messages.
4. The first time you contribute, a bot asks you to sign the [Contributor License Agreement](https://github.com/haxtheweb/cla/blob/main/CLA.md) with a comment on the pull request.
5. CI packages and tests the app on Linux, Windows and both kinds of Mac. A Mac job that was cancelled or failed while making the disk image is usually the runner, not your change; ask for a re-run.
