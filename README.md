<p align="center">
  <a href="https://angelinei.github.io/skillxgames-mini-arcade/"><img src="assets/preview.png" width="100%" alt="Skillxgames Mini Arcade: 4 tiny games for sharp minds"></a>
</p>

<h1 align="center">Skillxgames Mini Arcade</h1>

<p align="center">
  <b>4 tiny browser games for sharp minds.</b> Free, no sign-up, no build step, zero dependencies.<br>
  <a href="https://angelinei.github.io/skillxgames-mini-arcade/"><b>▶ Play now</b></a> ·
  <a href="https://skillxgames.com/">285 more games on Skillxgames</a> ·
  <a href="https://www.youtube.com/@skillxgames">YouTube</a>
</p>

## The games

| Game | Trains | How it works |
|---|---|---|
| ➗ **[Math Blitz](https://angelinei.github.io/skillxgames-mini-arcade/games/math-blitz.html)** | Mental math, speed | 60 seconds of arithmetic that gets harder as you go. Right answers build a combo up to x8. |
| 🧠 **[Memory Grid](https://angelinei.github.io/skillxgames-mini-arcade/games/memory-grid.html)** | Visual memory | Tiles glow for a moment: tap them all back. One more tile each level, and the grid grows. |
| 🎨 **[Color Clash](https://angelinei.github.io/skillxgames-mini-arcade/games/color-clash.html)** | Focus, inhibition | Tap the *ink* color, not the word (a Stroop-effect game). A wrong tap costs 3 seconds. |
| 🔢 **[Pattern Hunter](https://angelinei.github.io/skillxgames-mini-arcade/games/pattern-hunter.html)** | Logic, number sense | Find the next number in a sequence. 10 rounds, and faster answers score more. |

<p align="center">
  <img src="assets/screen-clash.png" width="49%" alt="Color Clash gameplay">
  <img src="assets/screen-pattern.png" width="49%" alt="Pattern Hunter gameplay">
</p>

Every game works with a mouse, a touchscreen or the keyboard, remembers your high score in your browser, and has 8-bit sounds you can mute.

## Run it locally

No install needed: it's plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/Angelinei/skillxgames-mini-arcade.git
```

Then open `index.html` in your browser.

## How it's built

```
index.html          the arcade hub
games/*.html        one file per game (markup, styles and logic together)
css/arcade.css      shared retro styles and color tokens
js/arcade.js        shared helpers: high scores, sounds, timer, game-over screen
```

Want to add a game? Copy any file in `games/`, keep the same structure (start screen, HUD, game-over screen) and use the helpers in `js/arcade.js`.

## About Skillxgames

[Skillxgames](https://skillxgames.com/) is retro arcade edutainment: 289 small games for sharp minds, a community, a feed, records for everything… and a pixel dragon to adopt. This mini arcade is a small open-source taste of it.

Made by [Angéline Poitout](https://github.com/Angelinei), learning designer and AI product builder.

## License

Code under the [MIT License](LICENSE). The Skillxgames name and the mascot artwork are not covered by the license.
