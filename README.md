# Story collage reels

Vertical 9:16 story reels in the style of the agency reference ("Work with us → Book a call", the Elisha Otis elevator reel):
- colourised photo collage cut into depth planes, with a multiplane camera
- animated on twos (12 fps steps inside 24 fps)
- captions in teal and paper strips that pop word by word and sit inside the scene
- impact glitch frames, white paper cards, a few iconic real clips

Built with Remotion 4.

## Reels
| Composition | What | Length |
|---|---|---|
| `AmulTeaser` | Amul, 1946 Kaira milk strike, captions only (v1) | 10 s |
| `MuskTeaser` | SpaceX's third failed launch, v1 (ChatGPT images + one real photo) | 10 s |
| `MuskTeaserV2` | v2: real 2008 photos/video from Wikimedia Commons + ChatGPT gap-fills, every still split into planes | 15 s |
| `MuskTeaserV3` | v3: v2 plus iconic SpaceX clips (Flight 3 liftoff and onboard view, the Flight 4 celebration) | 17 s |

Every composition has a `…Safe` twin that overlays the Reels safe zone.

## Run
```bash
npm install
swiftc -O scripts/cutout.swift -o scripts/cutout      # macOS Vision subject cutout
scripts/fetch_iconic.sh                               # only for MuskTeaserV3 (SpaceX clips, not committed)
npx remotion studio
npx remotion render MuskTeaserV3 out/musk_teaser_v3.mp4 --crf=16
```

## Layout
- `src/v2/kit.tsx`: the editing grammar:
  - `useStep` (on twos), `settle` (snap-settle ease), `whipIn`, `move`
  - `Strip` / `Bare` captions, `Impact` glitch frames, `Finish` (grain, halftone, vignette, dust)
- `src/v2/MuskTeaserV2.tsx` / `V3.tsx`: the `Rig` multiplane camera (per-plane depth); `Clip` (stepped, 9:16-cropped real footage).
- `scripts/`:
  - `cutout.swift`: Vision cutout (`each` = one PNG per instance)
  - `plate.py`: inpainted clean plates
  - `prep_musk_v2.py`: layer prep for v2/v3
  - `sfx*.py`: procedural SFX beds (no music)
  - `fetch_iconic.sh`
- `public/musk/real/`: Commons files. **Credits are in `CREDITS.txt`.** CC BY files need on-screen or caption credit.
- `public/musk/iconic/SOURCES.txt`: the SpaceX YouTube sources.
- `REFERENCE_TEARDOWN.md` + `ref/`: frame-level teardown of the reference:
  - Part 1: structure
  - Part 2: 12 fps motion analysis
  - Part 3: how each animation is built (layer maps)

## Facts used in the Musk reels
- Falcon 1 flights 1–3 failed (2006, 2007, Aug 2008). Flight 4 reached orbit on 28 Sep 2008.
- Musk on 2008: "the worst year of my life". On flight 4: "the last money that we had". Verify both before posting.
