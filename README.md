<div align="center">

<img src="icon.png" width="96" alt="Studyloom icon">

# Studyloom

**Endless generative focus music, with a living ASCII world behind it.**

Sixteen hand-built scenes drawn entirely out of text characters, each one reacting to the music, with a built-in focus timer.

[![Release](https://img.shields.io/github/v/release/aalixn/Studyloom?style=flat-square&color=8a7cff)](../../releases/latest)
![Platforms](https://img.shields.io/badge/platform-Windows%20%7C%20macOS-444?style=flat-square)
![Electron](https://img.shields.io/badge/built%20with-Electron-47848f?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

<img src="docs/gallery.jpg" alt="All 16 Studyloom scenes">

<sub>Still frames from the app. In the app everything moves.</sub>

</div>

## What's new in 1.7.2

Calmer ambience on four scenes and a rebuilt Snowy peaks.

**Sound**
- **Café corner:** no more sharp highs. Chatter, cups and the espresso machine are now warm and muffled, cups give a soft low clink, and the rain sounds like it's behind the café window.
- **Forest grove:** birds are lower, softer and less frequent with a little room echo; the stream is a soft babble instead of a hiss; the wind's high end is rolled off. (Zen garden shares the birds and stream, so it's softer too.)
- **Moonlit tide:** the big waves are about 30% quieter and less bright; the quiet waves are unchanged.
- **Train window:** realistic wheels over rail joints: the "ta-dum … ta-dum" of both bogies, a rolling rumble that swells with the carriage's sway, a faint rail hum and a rare soft squeal on curves. The cabin sound is unchanged.

**Picture**
- **Snowy peaks:** fixed a bug that drew the big mountain off-screen. It's now a layered range with a large central peak, two snowy shoulder peaks, two faint far ranges behind and dark foothills in front, each layer drifting at its own speed for depth. Moon and stars overhead; the blizzard is kept, slightly thinner, with an extra layer of gentle falling snow.

Older versions are listed on the [Releases](../../releases) page.

## Features

- **Endless generative music** made live with Web Audio, with moods, modes and soft beats that never loop.
- **16 animated ASCII scenes.** Every scene is drawn in text characters on a canvas, one colour family per scene.
- **Seamless motion.** Scenes never restart or jump; clouds drift, fires crackle and fish swim.
- **Focus timer.** A Pomodoro / countdown timer with a record of focus time kept by day.
- **An hourglass in the middle of the player,** also drawn in text characters. Drag it to turn it; while a focus round or break runs, its sand shows the time that's left.
- Runs offline, with no accounts and no tracking.

## The scenes

| | | | |
|---|---|---|---|
| **Quiet study**<br>Night window, drifting clouds | **Rainy evening**<br>Street level, headlight beams | **Campfire**<br>Pine treeline and fireflies | **Night drive**<br>Synthwave road |
| **Train window**<br>Hills, poles, birds | **Moonlit tide**<br>Storm-style waves, shooting stars | **Forest grove**<br>Pine valley and pond | **Snowy peaks**<br>Layered mountain range, snowfall |
| **Starfield drift**<br>Lava-lamp nebula | **City lights**<br>Towers, traffic, distant airliner | **Desert dusk**<br>Camel caravan | **Deep sea**<br>A circling shark |
| **Northern lights**<br>Blue spiral aurora | **Café corner**<br>Cottages, steam, candles | **Zen garden**<br>Koi pond, tadpoles | **Stormy lighthouse**<br>Lightning and spray |

Individual frames are in [`docs/scenes`](docs/scenes).

## Download

Grab the latest build from the [**Releases**](../../releases/latest) page.

| Platform | File |
|---|---|
| Windows 10/11 (64-bit) | `Studyloom Setup <version>.exe` |
| macOS, Apple Silicon | `Studyloom-<version>-arm64.dmg` |
| macOS, Intel | `Studyloom-<version>-x64.dmg` |

Installers are built automatically by GitHub Actions whenever a `v*` tag is pushed.

> **The builds are not code-signed**, so your OS will warn you the first time.
> - **Windows:** "Windows protected your PC" → **More info → Run anyway**.
> - **macOS:** open the `.dmg`, drag Studyloom to Applications, then right-click it → **Open**. If macOS says the app is damaged, run `xattr -cr /Applications/Studyloom.app`.

## Run from source

```bash
npm install
npm start
```

## Build installers

```bash
npm run dist:mac        # .dmg + .zip (run on a Mac)
npm run dist:win        # Windows installer (run on Windows)
```

## How it works

- `main.js`: the Electron shell.
- `index.html`: the player, scenes list, music engine, hourglass, focus clock and focus timer, all in one file.
- `ascii.js`: the ASCII scene engine, which is also embedded in `index.html`. Each scene is a stack of layers with `init`, `tick` and `paint`, coloured by a per-scene theme.

## License

MIT
