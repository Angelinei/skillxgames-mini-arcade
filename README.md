<p align="center">
  <a href="https://angelinei.github.io/skillxgames-mini-arcade/"><img src="assets/preview.png" width="100%" alt="Skillxgames Mini Arcade: 4 tiny games for sharp minds"></a>
</p>

<h1 align="center">Skillxgames Mini Arcade</h1>

<p align="center">
  <b>Lite versions of real <a href="https://skillxgames.com/">Skillxgames</a> games, free in your browser.</b> No sign-up, no build step, zero dependencies.<br>
  <a href="https://angelinei.github.io/skillxgames-mini-arcade/"><b>▶ Play now</b></a> ·
  <a href="https://skillxgames.com/">289 full games on Skillxgames</a> ·
  <a href="https://www.youtube.com/@skillxgames">YouTube</a>
</p>

## The games

| Game | Trains | How it works |
|---|---|---|
| 📈 **[Compound Climb](https://angelinei.github.io/skillxgames-mini-arcade/games/compound-climb.html)** ★ | Money sense | Our star game. Pick when three friends start investing and how much, fast-forward 40 years, and hold (or panic-sell) through crashes. Score = everyone's money at 65, after inflation. |
| 🫠 **[Emoji Decoder](https://angelinei.github.io/skillxgames-mini-arcade/games/emoji-decoder.html)** | Reading tone online | 🙃 🫡 💀: pick what each emoji really means before the minute runs out. Three levels, streak bonus up to ×4. |
| 🕯️ **[Side Hustle Sprint](https://angelinei.github.io/skillxgames-mini-arcade/games/side-hustle-sprint.html)** | Small business | Turn a candle hobby into first sales in 30 days: cost per item, pricing with fees, margin, channels, postage, break-even. |
| 🧠 **[Memory Grid](https://angelinei.github.io/skillxgames-mini-arcade/games/memory-grid.html)** | Visual memory | Bonus: tiles glow for a moment, tap them all back. The grid keeps growing. |

These are **lite demos**, written from scratch for this repository. The full games, with more levels, records and the community, are on [skillxgames.com](https://skillxgames.com/).

<p align="center">
  <img src="assets/screen-compound.png" width="49%" alt="Compound Climb: three friends growing their money over 40 years">
  <img src="assets/screen-hustle.png" width="49%" alt="Side Hustle Sprint: pricing a candle with marketplace fees">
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

Want to build your own game on this engine? Copy any file in `games/`, keep the same structure (start screen, HUD, game-over screen) and use the helpers in `js/arcade.js`.

## About Skillxgames

[Skillxgames](https://skillxgames.com/) is retro arcade edutainment: 289 small games for sharp minds, a community, a feed, records for everything… and a pixel dragon to adopt. This mini arcade is a small taste of it.

Made by [Angéline Poitout](https://github.com/Angelinei), learning designer and AI product builder.

## License

- **Code** (HTML, CSS, JavaScript logic): [MIT](LICENSE). Reuse it for your own games.
- **Content and brand** (game names and concepts, questions, scenarios, texts, the Skillxgames name and the mascot): © Angéline Poitout, all rights reserved.

Details in [NOTICE.md](NOTICE.md). The games are educational and simplified: nothing here is financial advice.
