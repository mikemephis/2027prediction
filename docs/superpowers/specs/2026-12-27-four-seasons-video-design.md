# 2027: The Four Seasons (15s video) - design

Status: waiting for approval

## Intent
Turn the "2027 - The Four Seasons" poster into a 15-second vertical video that acts out each season's word instead of showing the poster in pieces. Assumed use: personal yearly theme for WhatsApp Status, Reels and TikTok.

## Approaches considered
- A. One Disc: one disc lives through the year. Strong story, weaker calendar.
- B. Sundial: the poster's diagonal shadow sweeps through the months. Clear calendar, less punch.
- C. Living Poster: camera moves over the original poster. Most faithful, least different.
- **Picked: A + B.** The disc carries the action; the shadow is the clock hand that changes the seasons.

## Core idea
The diagonal edge on each poster circle becomes a clock hand. It makes one full turn in the video: a quarter turn per season, one of 12 month marks lighting per month. When it crosses into a new season, it wipes in the new colour. The year ends at the same diagonal it started from.

## Timeline (15.0s, 30 fps, 450 frames)
| Time | Scene | Disc | Text on screen |
|---|---|---|---|
| 0.0-1.5 | Opening | Frame 0 already shows the lit diagonal and the name (it is the thumbnail, so never black); the dial then appears | ABANG KAMAL |
| 1.5-4.0 | I | Dark brown. Heavy lines press in; it shakes but does not move | ENDURE / JAN - MAR / Stay steady under pressure. |
| 4.0-6.5 | II | Amber. Adds one ring per beat, like a tree | GROW / APR - JUN / Let consistency show. |
| 6.5-9.0 | III | Red floods the frame; scattered lines snap to one direction | EXPAND / JUL - SEP / One project. One direction. |
| 9.0-11.5 | IV | Flood and rings are carved away to a clean pale disc | REFINE / OCT - DEC / Keep only what matters. |
| 11.5-12.5 | Payoff | Month ring shows all four season colours, then disc narrows into the 0 | 2027 |
| 12.5-15.0 | Close | Still, with slow light only; last 1.5s fully readable | ABANG KAMAL / 2027 / THE FOUR SEASONS / Less perfection. More execution. / MMXXVII |

## Constraints
- 1080x1920, H.264 yuv420p, AAC, 30 fps, exactly 15s.
- Poster wording exactly; near-black paper texture, cream, gold, and the four season colours sampled from the poster.
- Keep text clear of app buttons. Strictest area shared by TikTok, Reels and Shorts: 288-1248px down, 120-888px across (780px across below 840px). Season word and months must sit inside it; check the rest per app before final.
- Each season's text is up within 0.5s and holds at least 1.5s.
- Serif font: closest openly licensed match, checked beside the poster.
- Sound generated in code: low hit per season, rising tone, clean stop at Refine, soft final note. Must also work on mute.
- No AI video, paid tools or uploads. Original image is never changed.

## Must not become
A slideshow, a busy effects reel, or a video too fast to read.

## Not included
Four-circle poster grid, voiceover, landscape or square versions.

## Builder's calls
- HyperFrames as engine (installed, reviewed, usage tracking off).
- Fonts: Gloock for 2027, Libre Baskerville for the rest (both OFL).
- Exact easing, line counts, grain and sound levels.

## Order and checks
1. Look stills (Paper Dial / Eclipse / Full Dial): waiting for Kamal's pick.
2. Low-quality full draft with sound.
3. Requested fixes, then final export.
4. Check frames at start, middle, end and each scene change; check spelling, text margins, and size, length, frame rate and sound with ffprobe.
