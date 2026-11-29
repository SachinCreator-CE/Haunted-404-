# Demon Cup · The Last Transmission

A haunted football 404 page for the **haX.baby 404 Hackathon** (theme: *The Last Transmission*).

Visit any address that doesn't exist on the site and the broadcast from the Hollow Ground cuts in: a 404 made from a cracked football, the last surviving tape of a 4–4 match, and a match you have to finish yourself against eleven demons.

## The brief, and how this meets it

| Rule | How |
|---|---|
| Served on any missing route | `404.html` sits at the site root. Vercel (and Netlify, GitHub Pages) serve it for every path that doesn't match a file. |
| Real `404` status, not a `200` in a costume | Because it is the host's `404.html`, missing routes answer with HTTP `404`. Only the home page (`index.html`) answers `200`. |
| A way home, back, or to search | **Home**, **Go back** and **Search the site** sit on the 404 screen and the scoreboard screen. There is a **Home** button during the match and **Back to home** on the full-time and win screens. |

The page also explains the error in plain words, in English, Hindi and Spanish, and suggests where you probably meant to go based on the broken address.

## What happens on the 404

1. **Signal lost.** The page names the address you tried and offers home, back and search.
2. **Play the last tape.** The camera kicks into the ball, the screen tears into static and the last frame of the match locks in, with a demon voice: *"There you are. I can see you."*
3. **Press Space (or tap the picture) to finish the match.** Dribble past Demon FC, beat the antlered keeper and score three before 90+7 to bring the signal back. Winning offers **Take me home**.
4. **At 6–4 the demons evolve.** Fail twice more and something older takes your soul and gives you its power.

### Controls

| | Keyboard | Touch |
|---|---|---|
| Start the tape / the match | Space or Enter | Tap Play / tap the picture |
| Dribble | Arrow keys or WASD | Drag the left stick |
| Shoot | Hold Space, release | Hold Shoot, release |
| Aim for a corner | Hold ↑ or ↓ while shooting | Push the stick up or down |
| Leave the match | Esc or **Leave** | **Leave** |

## Extras (side quests)

- **Works offline:** a service worker (`sw.js`) caches the pages, art and voices, so the 404 and the game still load with no connection.
- **Sound, with a mute:** a visible Sound button in the header mutes everything at once.
- **It knows the way back:** the 404 guesses which part of the site the broken address was after and offers a link.
- **Lost in three languages:** EN · हिंदी · ES switch for the help text and navigation.
- **A secret for the curious:** an old remote control code still works on the 404 screen.

## Accessibility and performance

- Every control is a real button or link and works from the keyboard, with visible focus. Captions show every spoken line, and the game canvas is labelled for screen readers.
- `prefers-reduced-motion` turns the transitions into instant scene changes.
- Pictures are WebP with smaller versions for phones. The voice files only load after you press Play. Character animations and the pitch are drawn once and reused, and a watchdog switches heavy effects off on slow devices.

## Files

```
index.html        Home page: a way into the 404, and this README explained
404.html          The haunted 404, the tape and the game (one self-contained file)
sw.js             Offline support
assets/
  intro*.webp     404 scene
  match*.webp     4–4 match scene
  og.jpg          Link preview image
  voice/*.mp3     Demon voice lines
```

## Run it locally

Any static server that serves `404.html` for missing paths works, for example:

```
npx serve .
```

Then open `http://localhost:3000/` for the home page and `http://localhost:3000/anything` for the 404. (Python's `http.server` does not use `404.html`, so the 404 won't show there.)

## Deploy on Vercel

1. Push this folder to a GitHub repository so `index.html` and `404.html` sit at the top level.
2. In Vercel: **Add New → Project**, import the repository, Framework Preset **Other**, no build command.
3. Deploy, then test `https://your-project.vercel.app/anything-made-up`.

## Credits and AI disclosure

- **AI assistance:** the code, game, transitions, sound design, voice processing, copy and this README were written with **Claude** (Anthropic's AI assistant), directed by the team during the hackathon.
- **Illustrations:** the two scenes (the 404 football and the 4–4 match) were supplied by the team.
- **Voice:** lines synthesised with the open-source [Flite](http://www.festvox.org/flite/) speech engine and processed with [FFmpeg](https://ffmpeg.org/) (pitch shifting, distortion and echo). All other sounds are generated live with the Web Audio API.
- **Fonts:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), via Google Fonts (SIL Open Font License).
