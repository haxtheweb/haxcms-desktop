# HAX The Desktop

[![Project Status: Active – The project has reached a stable, usable state and is being actively developed.](https://www.repostatus.org/badges/latest/active.svg)](https://www.repostatus.org/#active)
[![build](https://github.com/haxtheweb/haxcms-desktop/actions/workflows/build.yml/badge.svg?branch=master)](https://github.com/haxtheweb/haxcms-desktop/actions/workflows/build.yml?query=branch%3Amaster)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/haxtheweb/haxcms-desktop/badge)](https://securityscorecards.dev/viewer/?uri=github.com/haxtheweb/haxcms-desktop)
[![License](https://img.shields.io/github/license/haxtheweb/haxcms-desktop)](https://github.com/haxtheweb/haxcms-desktop/blob/master/LICENSE)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](https://github.com/haxtheweb/.github/blob/main/CODE_OF_CONDUCT.md)
[![Community Support](https://badgen.net/badge/support/community/cyan?icon=awesome)](https://github.com/haxtheweb/.github/blob/main/SUPPORT.md)
[![Discord](https://badgen.net/badge/icon/discord?icon=discord&label)](https://discord.gg/aCGxmRHEJP)
[![#HAXTheWeb](https://img.shields.io/badge/-HAXTheWeb-999999FF?style=flat&logo=data:image/svg%2bxml;base64,PHN2ZyBpZD0iZmVhMTExZTAtMjEwZC00Y2QwLWJhMWQtZGZmOTQyODc0Njg1IiBkYXRhLW5hbWU9IkxheWVyIDEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDE4NC40IDEzNS45NyI+PGRlZnM+PHN0eWxlPi5lMWJjMjAyNS0xODAwLTRkYzItODc4NS1jNDZlZDEwM2Y0OTJ7ZmlsbDojMjMxZjIwO308L3N0eWxlPjwvZGVmcz48cGF0aCBjbGFzcz0iZTFiYzIwMjUtMTgwMC00ZGMyLTg3ODUtYzQ2ZWQxMDNmNDkyIiBkPSJNNzguMDcsODMuNDVWNTVIODYuMnY4LjEzaDE2LjI2djQuMDdoNC4wN1Y4My40NUg5OC40VjY3LjE5SDg2LjJWODMuNDVaIi8+PHBvbHlnb24gcG9pbnRzPSIxNTMuMTMgNjMuNyAxNTMuMTMgNTEuMzkgMTQwLjU0IDUxLjM5IDE0MC41NCAzOS4wOSAxMjcuOTUgMzkuMDkgMTI3Ljk1IDI2Ljc5IDEwMi43OCAyNi43OSAxMDIuNzggMzkuMDkgMTE1LjM2IDM5LjA5IDExNS4zNiA1MS4zOSAxMjcuOTUgNTEuMzkgMTI3Ljk1IDYzLjcgMTQwLjU0IDYzLjcgMTQwLjU0IDc2IDEyNy4zNiA3NiAxMjcuMzYgODguMyAxMTQuNzggODguMyAxMTQuNzggMTAwLjYxIDEwMi4xOSAxMDAuNjEgMTAyLjE5IDExMi45MSAxMjcuMzYgMTEyLjkxIDEyNy4zNiAxMDAuNjEgMTM5Ljk1IDEwMC42MSAxMzkuOTUgODguMyAxNTIuNTQgODguMyAxNTIuNTQgNzYgMTY1LjcyIDc2IDE2NS43MiA2My43IDE1My4xMyA2My43Ii8+PHBvbHlnb24gcG9pbnRzPSIzMy4xMyA2My43IDMzLjEzIDUxLjM5IDQ1LjcyIDUxLjM5IDQ1LjcyIDM5LjA5IDU4LjMxIDM5LjA5IDU4LjMxIDI2Ljc5IDgzLjQ4IDI2Ljc5IDgzLjQ4IDM5LjA5IDcwLjg5IDM5LjA5IDcwLjg5IDUxLjM5IDU4LjMxIDUxLjM5IDU4LjMxIDYzLjcgNDUuNzIgNjMuNyA0NS43MiA3NiA1OC44OSA3NiA1OC44OSA4OC4zIDcxLjQ4IDg4LjMgNzEuNDggMTAwLjYxIDg0LjA3IDEwMC42MSA4NC4wNyAxMTIuOTEgNTguODkgMTEyLjkxIDU4Ljg5IDEwMC42MSA0Ni4zMSAxMDAuNjEgNDYuMzEgODguMyAzMy43MiA4OC4zIDMzLjcyIDc2IDIwLjU0IDc2IDIwLjU0IDYzLjcgMzMuMTMgNjMuNyIvPjwvc3ZnPg==)](https://haxtheweb.org/)

HAX The Desktop runs [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs) wrapped in Electron. Sites are stored in `_sites` in your home directory.

![HAXcms nodejs backend](screenshots/haxcms-nodejs.png)

The app starts the real haxcms-nodejs server (`dist/app.js`) in no-login local mode. That mode only listens on `127.0.0.1` and refuses writes from other origins, so the desktop app needs a haxcms-nodejs release that includes those guards; it will refuse to start on an older one.

## How to run

```bash
npm install
npm start
```

## Testing against haxcms-nodejs main

CI tests against haxcms-nodejs `main`, not the last npm release. To do the same locally:

```bash
git clone https://github.com/haxtheweb/haxcms-nodejs.git ../haxcms-nodejs
(cd ../haxcms-nodejs && yarn install && npm run build)
rm -rf node_modules/@haxtheweb/haxcms-nodejs
ln -s ../../../haxcms-nodejs node_modules/@haxtheweb/haxcms-nodejs
npm test    # boots the server outside Electron and checks it end to end
npm start
```

## How to package for distribution

Packaging uses [Electron Forge](https://www.electronforge.io/) (`forge.config.js`). Each installer is built on its own operating system:

```bash
npm run package   # the packaged app, in out/
npm run make      # installers for the OS you are on, in out/make/
```

| Built on | Installers |
| --- | --- |
| Linux | `.deb`, `.AppImage`, `.zip` (the AppImage needs `mksquashfs`: `sudo apt-get install squashfs-tools`) |
| Windows | Squirrel `Setup.exe` |
| macOS (Apple silicon and Intel) | `.dmg`, `.zip` |

The app ships as an asar archive with Electron fuses set, so the binary can't be run as plain Node, opened with `--inspect`, or pointed at different app code.

## Testing the packaged app

```bash
npm run package
npm run test:app   # Linux without a display: xvfb-run -a npm run test:app
```

`test/packaged-app.test.js` launches the packaged binary and checks the fuses, that the dashboard loads, that a site can be created and opened, that the page can't leave the local server, and that quitting stops the server.

CI (`.github/workflows/build.yml`) does this on Linux, Windows and both macOS architectures for every pull request, against haxcms-nodejs `main`. The installers from each run are attached to it as artifacts, so a change can be tried on a real machine before it is released.

## Releasing

See [docs/RELEASING.md](docs/RELEASING.md) for cutting a release and setting up code signing.
