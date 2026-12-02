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

## What's new in 1.8.0

The focus timer is now the centre of the app.

**A 3D clock in the middle**
- The countdown is a big 3D clock made of soft white blocks, drawn in text characters like the hourglass. It sways and floats slowly; drag it to turn it, click it to start or pause.
- Under it: a strip showing the rounds and breaks in this set, what's happening now, and Start / Skip / Reset.
- The app opens on a 3D hourglass; **Focus** (or T) brings the clock in, collecting it out of the scene. **G** switches between the clock and the hourglass.
- The blocks shift, hop and regrow into each new number as the time changes.
- **Stopwatch mode** counts up and races your best: a bar under the clock shows your usual and your longest session; pass your best and the clock turns gold and jumps. **Finish** saves the session.
- **Stats** (and timer settings) have their own button in the bar; the keyboard shortcuts are folded behind **Hotkeys** (or ?).

**Each scene plays with the clock**
- Snow (Snowy peaks), sand (Desert dusk), leaves (Forest grove) and petals (Zen garden) settle on top of the digits.
- Rain splashes off the tops and drips from the bottom edges (Rainy evening, Stormy lighthouse, with lightning and the beam lighting the clock).
- Campfire light flickers on it from below while embers slide round it and fireflies light up the faces they pass; bubbles slide round it in the Deep sea.
- Moonlit tide and Zen garden reflect it in the water; headlights, streetlamps, aurora, candlelight and passing poles light or shade it in the other scenes.

**Breaks**
- When a focus round ends the clock scatters into the scene (embers, raindrops, leaves, bubbles, sand, steam, spray...) and reforms as the break time. Every scene has its own version.
- During a break the clock takes on the scene's colour and breathes: in for four seconds, out for four.
- The music follows the timer: breaks switch to ambience (nature sounds only), and the full mix fades back in a few seconds before the next focus round. You can change this under Timer settings.

Older versions are listed on the [Releases](../../releases) page.

## Features

- **Endless generative music** made live with Web Audio, with moods, modes and soft beats that never loop.
- **16 animated ASCII scenes.** Every scene is drawn in text characters on a canvas, one colour family per scene.
- **Seamless motion.** Scenes never restart or jump; clouds drift, fires crackle and fish swim.
- **Focus timer at the centre.** A 3D clock in white blocks that reacts to every scene, scene-themed break transitions, a breathing break, and a record of focus time kept by day.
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
- `index.html`: the player, scenes list, music engine, hourglass, 3D clock and focus timer, all in one file.
- `ascii.js`: the ASCII scene engine, which is also embedded in `index.html`. Each scene is a stack of layers with `init`, `tick` and `paint`, coloured by a per-scene theme.

## License

MIT
