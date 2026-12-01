# Demon Cup · The Last Transmission

A haunted football 404 page for the **haX.baby 404 Hackathon** (theme: *The Last Transmission*).

Visit any address that doesn't exist on the site and the broadcast from the Hollow Ground cuts in: a 404 made from a cracked football, the last surviving tape of a 4–4 match, and a match you have to finish yourself against eleven demons.

## The brief, and how this meets it

| Rule | How |
|---|---|
| Served on any missing route | `404.html` sits at the site root. Vercel (and Netlify, GitHub Pages) serve it for every path that doesn't match a file. |
| Real `404` status, not a `200` in a costume | Because it is the host's `404.html`, missing routes answer with HTTP `404`. Only the home page (`index.html`) answers `200`. |
| A way home, back, or to search | **Home**, **Go back** and **Go to an address** (type anything after `haunted-404.vercel.app/`) sit on the 404 screen and the scoreboard screen. There is a **Home** button during the match and **Back to home** on the full-time and win screens. |

The page also explains the error in plain words, in English, Hindi and Spanish, and suggests where you probably meant to go based on the broken address.

## What happens on the 404

1. **Signal lost.** The page names the address you tried and offers home, back and an address box.
2. **Play the last tape.** The camera kicks into the ball, the screen tears into static and the last frame of the match locks in, with a demon voice: *"There you are. I can see you."*
3. **Press Space (or tap the picture) to finish the match.** Dribble past Demon FC, beat the antlered keeper and score three before 90+7 to bring the signal back. Winning offers **Take me home**.
4. **At 5–4 the demons evolve.** Fail twice more and something older takes your soul and gives you its power.
5. **At 7–4 the Red Card comes.** A red demon climbs out of the pitch, eats all of Demon FC and fights you side-on, Shadow Fight style: his giant sword and fireballs against your bare hands. Your fists can't hurt him, and he cuts you down.
6. **70% demon.** As you lie on the turf, the Static Queen rises on her throne and mocks you: bare hands against a sword, how pathetic. Then she pours herself into you: *"Now you have merged 70% with the demon."* You get up with a shadow axe. Now he bleeds.
7. **The last light.** When he is nearly finished, the axe drains every floodlight and every voice in the stands into one huge ball of energy and throws it at him. The Red Card is gone, the signal comes back, and the pitch comes alive again: lights up, confetti, fireworks, and the skeletons in the stands turn back into people. Then the match is over for good: the page counts down and takes you back to the 404, where you can go home, go back or type an address.
8. **She doesn't let go.** Back on the 404, the Static Queen speaks one last time: *"The page is free. But I still have your soul. And I will be watching."* The 0 in the 404 opens into her eye and follows your cursor, every pair of eyes in the stands opens at once, and the tab is renamed *I am watching*. The page remembers: come back to any missing address later and it greets you with *"You came back. I kept your seat."*, and the home page reports your soul as not returned. Each return is worse: the second time, Demon FC greets you and every pair of eyes in the stands turns to you; from the third, the page tells you that you never left.

### Controls

| | Keyboard | Touch |
|---|---|---|
| Start the tape / the match | Space or Enter | Tap Play / tap the picture |
| Dribble | Arrow keys or WASD | Drag the left stick |
| Shoot | Hold Space, release | Hold Shoot, release |
| Aim for a corner | Hold ↑ or ↓ while shooting | Push the stick up or down |
| Leave the match | Esc or **Leave** | **Leave** |

In the fight with the Red Card:

| | Keyboard | Touch |
|---|---|---|
| Move | ← → or A D | ◀ ▶ |
| Jump (over fireballs and the fire wave) | ↑ or W | ▲ |
| Punch (press again to combo: jab, cross, uppercut), or swing the axe once you have it | J, Z or Space | Punch / Axe |
| Kick (press again for a roundhouse) | K or X | Kick |
| Block (not the overhead smash). Tap it just as he hits to **parry** and stagger him | Hold L, ↓ or S | Hold Block |
| Dodge roll (rolls through his attacks, even under him) | Shift or U | Dodge |
| Shadow attack (a dash punch, later a shadow chop), when the meter is full | E or Q | Shadow |

Fight with style: combos, parries, perfect dodges and mixing up your moves raise a style rank from D to SS (*Dull, Cold, Brutal, Atrocious, Sinister, Soul-stealer*). Each rank adds 6% damage, and taking a hit drops you back down.

## Extras (side quests)

- **Works offline:** a service worker (`sw.js`) caches the pages, art and voices, so the 404 and the game still load with no connection.
- **Sound, with a mute:** a visible Sound button in the header mutes everything at once.
- **It knows the way back:** the 404 guesses which part of the site the broken address was after and offers a link.
- **Lost in three languages:** EN · हिंदी · ES switch for the help text and navigation.
- **A secret for the curious:** an old remote control code still works on the 404 screen.
- **Tape 7 (for judges in a hurry):** type `777` on the 404, or visit [`/777`](https://haunted-404.vercel.app/777), and Play skips straight to 7–4 and the Red Card.

## The haunting

Small things, so the page never feels quite empty:

- Sit still on the 404 and eyes open in the dark stands. Move, and they close, one by one.
- Something in the goal behind the ball looks at you once, right after the page tunes in.
- The headline sometimes flickers into a different headline for a fraction of a second.
- Switch tabs and the tab title begs you to *Come back…*; return and it says *I saw you leave*.
- With sound on: a low drone and wind through the stands, distant moans, whispers that travel from one ear to the other (wear headphones), a crowd murmur that goes dead silent when you step into their box, a heartbeat in the last 20 seconds, and a referee's whistle when the Red Card arrives and when he falls.
- In the match the floodlights sometimes fail and only the demons' eyes are left. When lightning flashes over the stands, look up.
- The soul is kept in your browser (`localStorage`, key `hkSoul`). Clear the site's data to get it back.

## Accessibility and performance

- Every control is a real button or link and works from the keyboard, with visible focus. Captions show every spoken line, and the game canvas is labelled for screen readers.
- `prefers-reduced-motion` turns the transitions into instant scene changes, and switches off the flickers, title glitches, floodlight blackouts, camera shake and the lightning. Flashes are brief and never repeat more than three times a second.
- The console stays clean. The one line you will see is the browser noting that the page itself answered `404`, which is the point.
- Pictures are WebP with smaller versions for phones. The voice files only load after you press Play. Character animations and the pitch are drawn once and reused, and a watchdog switches heavy effects off on slow devices.

## Files

```
index.html        Home page: a way into the 404, and this README explained
404.html          The haunted 404's markup: the 404 screen, the tape, the game panels
css/
  404.css         Styles for the 404, the tape and the game HUD
  home.css        Styles for the home page
js/
  404.js          Everything the 404 does, in one plain script (see below)
  home.js         The home page's address box, soul status and offline support
sw.js             Offline support (service worker)
assets/
  intro*.webp     404 scene
  match*.webp     4–4 match scene
  og.jpg          Link preview image
  voice/*.mp3     Demon voice lines
```

### Reading the code

There is no build step and no library: open the files and they are what runs. `js/404.js` starts with a table of contents and is laid out in reading order, one section per part of the experience:

- **The 404 itself:** the missing path, the copy in three languages, the guess at where you meant to go, and the ways out (home, back, the address box).
- **Atmosphere:** the tape timecode, embers, film grain and static, and the sound, which is synthesised live with the Web Audio API (drones, wind, crowd, thunder, heartbeat). Only the voice lines are recordings.
- **The tape and the match:** play and rewind transitions, the pitch in world units, the match state and simulation, Demon FC's evolution, and the drawing (baked sprite frames, the crowd, colour grading).
- **The Red Card fight:** a side-on fighter built from forward kinematics, with poses as joint angles, combos, parry and dodge windows, and style ranks. Then the Static Queen's possession, the axe, the last light, and the restored pitch.
- **The haunting:** eyes in the stands, her eye in the ball, the tab title, the ending, and return visits that get worse each time.

Every section opens with a comment saying what it does, and names follow the story, for example `startPossession`, `startFinisher`, `restorePitch` and `epilogue`.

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

- **Inspiration:** the demons, the Static Queen's possession and the half-demon form owe a lot to *Black Clover*, and the demons evolving mid-match owes a lot to *Blue Lock*. The characters here are original designs, not taken from either series.
- **AI assistance:** the code, game, transitions, sound design, voice processing, copy and this README were written with **Claude** (Anthropic's AI assistant), directed by the team during the hackathon.
- **Illustrations:** the two scenes (the 404 football and the 4–4 match) were generated with ChatGPT 6.2 Astra, directed by the team.
- **Voice:** lines synthesised with the open-source [Flite](http://www.festvox.org/flite/) speech engine and processed with [FFmpeg](https://ffmpeg.org/) (pitch shifting, distortion and echo). All other sounds are generated live with the Web Audio API.
- **Fonts:** [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), via Google Fonts (SIL Open Font License).
