# Reference teardown: "Work with us → Book a call" (Elisha Otis elevator reel)

Source: `~/Downloads/Work with us → Book a call..mp4`. All numbers below were measured from the file: per-frame pixel diffs, local Whisper word timings, spectrogram, sampled pixels. Frame sheets are in `ref/`.

## 1. Specs
- **Format:** 720×1280, 24 fps file, 68.75 s. The VO starts on frame 0. A hard cut to black at 67.33 s leaves a 1.4 s black tail.
- **Animated on twos:** every odd frame is an exact repeat of the even frame before it (odd-frame diff median 0.05, max 0.6; even-frame diff median 8.7).
  - So all motion steps at 12 fps, including camera moves, text and puppets. This is the single biggest reason it feels like archival stop-motion rather than "AI video".
- **Constant motion:** 86% of 2-frame steps contain visible change, so almost nothing ever holds still.
- **VO:** male, fast. 213 words over 67 s is about 191 wpm. Most pauses between lines are trimmed to 0.25–0.5 s.

## 2. Story structure (5 acts + bookend)
| Act | Time | Job |
|---|---|---|
| Cold open | 0.0–7.9 | Climax preview (platform, axe, impact glitch), then the stakes (the moment is why skyscrapers exist). The only modern, saturated shot in the film. |
| Problem | 7.9–25.9 | White card "It's 1854." → Otis → elevators exist → cables snap → people die → white card (consequence) → building capped at 6 floors → the rhetorical question. |
| Invention + rejection | 25.9–35.2 | The safety brake → nobody believes him → letter to Barnum → white card "and asks for a stage." |
| The demo (climax) | 35.2–53.3 | The longest act, about 18 s, all in one 2.5D set (Crystal Palace): crowd, Otis rises, axe, impact, drop, brake, "All safe, gentlemen. All safe." |
| Legacy | 53.3–62.5 | Dip to black, "Three years later", a switch to **B&W**, then an accelerating city montage (Manhattan, Chicago, Dubai, Shanghai at about 0.6–0.7 s each). |
| Bookend | 62.5–67.3 | **Reuses the opening shots** (Otis, axe, the same impact glitch) for the closing line. Then black. |

## 3. Shot list
| Time | Picture | Move / transition |
|---|---|---|
| 0.00 | Otis on the platform, medium | slow push; teal strip builds word by word |
| 1.58 | axe man + chain, close | hard cut; paper-tag captions sit **behind the chain** |
| 2.17 | **IMPACT**: negative frame → red/cyan channel-split frame | 2 steps ≈ 0.17 s; the swing happens "inside" the flash |
| 2.33 | axe man, after the swing | — |
| 2.6 | wide: platform + crowd foreground | caption tags stack up the tower |
| 5.33 | tilt up through clouds → modern skyscrapers, saturated blue | clouds drift **in front of** "skyscrapers"; mixed-size bare text |
| 7.92 | **white paper card** | hard cut, text typed in sync with VO |
| 9.25 | Otis seated, chin on hand | push-in; blueprint slides up from the bottom |
| 12.08 | rope on a plaster wall → cage descends on the rope into frame | puppet drop |
| 13.42 | B&W early elevator photo | hard cut |
| 14.33 | ornate green iron elevator doors | hard cut |
| 15.25 | rope again; rope frays and **snaps** | the rope passes in front of the text |
| 17.0 | tilt down to a body on the floor | — |
| 18.08 | white card | hard cut |
| 21.0 | building **grows floor by floor** under a light beam; "6 floors" + orange block | literal animation |
| 23.67 | worker on a girder above the city | deep-blue strip |
| 25.92 | a hand gestures at a plain wall, mixed-size text → pan to Otis presenting to a sceptic → the cage **pops in** between them | in-set camera move |
| 29.83 | Otis close → pull back to Otis at a desk, writing | move |
| 32.58 | Barnum in a ringmaster coat with performers | ⚠ reads as a famous film actor's likeness; don't copy |
| 34.0 | white card | hard cut |
| 35.25 | empty platform set | the caption is pinned to the set and scales with the camera |
| 37.4 | crowd foreground layer, top hats looking up | fast tilt |
| 38.9 | Otis **rises into frame**; the platform rides up; the camera tilts down to the crowd | caption follows Otis |
| 42.3 | Otis close-up | — |
| 44.0 | pan to the axe man | continuous move |
| 45.75 | **IMPACT** glitch again | 2 steps |
| 46.0 | pull back to wide + crowd | — |
| 47.7 | platform judders down | — |
| 49.5 | platform; small label beside Otis | — |
| 51.9 | wide, a big strip across the frame | — |
| 53.3 | **dip to black** (~0.4 s); text on black; a B&W building fades up | colour → B&W = time jump |
| 54.75 | B&W cage interior | hard cut |
| 56.0 | B&W elevator door | hard cut |
| 57.25 | B&W archival street footage (people walking) | real moving footage |
| 58.58 | skyline through bridge railings | hard cut |
| 59.75–61.75 | one city per word, ~0.6–0.7 s each | small teal city pills |
| 62.5 | **back to colour**: the opening Otis shot → pan to the axe | bookend |
| 63.75 | **IMPACT** glitch (third time, same moment) | — |
| 64.0 | pull back to wide + crowd | — |
| 67.33 | black | hard cut |

**Cut rhythm:** about 30 hard cuts plus about a dozen fast virtual-camera moves inside the same set. A new framing comes every ~1.5–2 s, and the cuts land on the first word of a new phrase.

## 4. Motion language
1. **On twos everywhere** (see §1).
2. **2.5D cut-out sets:** each scene is foreground / subject / background layers. The Crystal Palace act is one set filmed from about 8 framings by a virtual camera that pans, tilts and pulls back with ease-in-out moves of about 0.3–1.5 s, instead of cutting.
3. **Puppet animation of photo cut-outs:** rigid layers move with almost no limb animation. Otis rises into frame, the cage descends on the rope, the platform rides up and drops, the building stacks floors. The axe swing uses only a few poses.
4. **Literal visualisation:** almost every noun in the VO gets its own image or action (cables → a rope that snaps; "dying" → a body; "six floors" → the building grows to 6 floors; "stage" → the exhibition). This is why it holds attention at 191 wpm.

## 5. Transitions (only 4 kinds)
| Type | Where | Recipe |
|---|---|---|
| Hard cut | almost everywhere | on the phrase's first word |
| Impact glitch | the axe hit, 3 times (2.17, 45.75, 63.75) | 1 negative frame + 1 red/cyan channel-split frame, each held 2 frames. Reserved for the single most violent moment. |
| White paper card | 7.92, 18.08, 34.0 | hard cut to off-white paper `#EEE0E4` with a vignette to `#ACA2A2`; ghosted elevator tower bottom-left; small dark serif text typed with the VO. Used as chapter breaks at the story's turns (when / consequence / the ask). |
| Dip to black | 53.3 | ~0.4 s fade down; text on black; the next act fades up in B&W. Marks the time jump. |

## 6. Captions
- **Font:** condensed italic serif with tight tracking (Instrument Serif Italic is a close free match).
- **Teal strip:** sampled `#215763`. A deeper navy-teal `#104158` is used once ("Why build higher"). White text.
- **Strip first, then words:** the strip appears at the **full phrase width**, then the words pop in hard (no fade) exactly as they're spoken. A second line adds a second strip.
- **Pinned in the world:** captions are parented to the subject or set. They move and scale with the camera and follow Otis as he rises, rather than sitting in a fixed band.
- **Layered in depth:** the chain passes in front of "cut the only", the rope in front of "keep snapping", clouds in front of "skyscrapers".
- **Four variants:**
  1. Teal strip: story beats.
  2. Bare cream text with **one key word 2–3× bigger** ("skyscrapers", "Otis", "dying.", "showman", "New York", "passenger elevator"): mood shots.
  3. Beige paper tags: the glitch shot.
  4. Dark text on the white cards; small teal pills for city names.
- **Clearing:** only the current phrase is on screen, and it clears at the cut.

## 7. Grade and texture
- **Story acts:** colourised-archival look with warm browns and orange, muted saturation (≈40 on my 0–255 scale) and lifted blacks.
- **Legacy act:** B&W with a green-teal tint (saturation ≈11).
- **The one modern shot** is saturated blue, to say "today".
- **Overlays:** halftone/print dot texture plus grain, dust, vignette and soft edges.

## 8. Sound
- **VO:** sits on top, fast and tightly edited.
- **Music bed under everything:** the spectrogram shows sustained tonal lines. It sits close to the VO level in the pauses, so it is only lightly ducked.
- **Sub-bass hits/drones on the big beats:** the open (0–2 s), skyscrapers (5–7), cables/dying (15–20), Otis rising (40–41), the axe (44.6–45.5), the montage (57–58) and the ending (63–66).
- **Drop to near-silence before the first white card:** pauses at 4.1 s and 7.7 s measure about −30 dBFS, against −13 to −17 elsewhere. This sells the time jump.
- **Crowd ambience** runs under the Crystal Palace act.

## 9. Gaps vs our Amul v1 → changes for v2
| Reference | Our v1 | Change |
|---|---|---|
| Animated on twos (12 fps steps) | smooth 30 fps | render at 24 fps; quantise every animation to `floor(f/2)*2` |
| Puppet animation of cut-outs (rise, drop, grow) | Ken Burns + light parallax only | animate the cut-outs: cans lifted/set down, the lorry driving off empty, a queue growing can by can |
| Strip at full width, words pop on the beat | strip wipes, words fade | strip first, hard word pops; caption parented to the subject layer |
| Captions behind foreground objects | always on top | slot some captions between the bg and fg layers |
| Glitch only on the single impact moment | teal flash on every cut | hard cuts everywhere; invert + red/cyan impact only on the strike moment |
| White paper cards as chapter breaks | none | "It's 1946." white card after the cold open |
| Mixed-size bare text on mood shots | strips only | e.g. "not a single **drop**" |
| B&W for the later/legacy act | all colour | Amul's growth (1955 →) in B&W, back to colour for the bookend |
| Halftone texture | grain only | add a halftone dot overlay |
| Music bed + sub hits + silence drop | crackle + whooshes | needs a decision: your rule is no generated beds, so either a real track at posting or sub hits only |

Do not copy: the Barnum shot's film-star likeness. Also check archival claims (their "Dubai" frame isn't Dubai).

---

# Part 2: frame-level analysis (all 825 unique frames, 12 per second)

**Method:** every distinct frame was read in sheets (`ref/12fps/`, one row = 1 second).
- Camera motion was measured between consecutive frames with feature tracking (similarity transform: pan, tilt, zoom, rotation).
- Parallax was measured as the dense optical-flow spread after removing that global motion.
- Caption word pops were detected from teal-strip pixels and matched to the Whisper word starts.
- Chart: `ref/motion_caption_grade_timeline.png`. Raw data: `ref/motion_per_step.json`.

## A. Rhythm, measured
- **Shot / framing length:** median **1.33 s**, mean 1.75 s, IQR 0.92–2.50 s, min 0.58 s (city montage), max 5.9 s (brake → "All safe").
- **Motion share:** the camera is moving in **77%** of steps. Only 23% are near-still (<1 px/step at 360 px width), and most of those are the white cards and the archival photos.
- **The heartbeat:** the speed chart is a train of **spike → decay** shapes, about one every 1.3–2 s. Each new framing arrives at peak speed and settles. This snap-then-settle pulse is the feel of the piece.

## B. Camera move recipes (with numbers)
| Recipe | What happens | Numbers | Examples |
|---|---|---|---|
| **Snap-settle** (default) | The cut lands with the camera already at full speed, usually a pull-back of 15–50% scale and/or a tilt, then it decays | speed halves in **2 steps (0.17 s)** and falls to 10% in **6 steps (0.5 s)**, roughly an exponential ease-out (`Easing.out(Easing.exp)` or `bezier(0.16,1,0.3,1)` over ~8 steps) | 0.17, 5.75, 12.08, 23.67 (−45% zoom), 29.83 (−23%), 32.58 (−40%), 47.33 |
| **Whip-through** (same set, new framing) | Accelerate over **3 steps (0.25 s)**, the framing changes at peak speed, then snap-settle into the new framing. Total ≈ 0.4–0.7 s. Used instead of a cut inside the Crystal Palace set | ease-in 3 steps → peak 15–30 px/step → ease-out 6 steps | 2.33 (axe close → wide tower), 37.17 (tilt to crowd), 39.0, 42.41 (push to Otis), 44.83 (tilt to axe), 46.41 (pull to wide), 62.83, 65.0 |
| **Slow build** | Long acceleration (8–14 steps, 0.7–1.2 s) into a reveal | e.g. 26.83 → 27.58: 9 steps of acceleration, then the pull-back reveals Otis and the sceptic (−50% scale) | 26.83, 29.92, 43.42, 50.17, 64.0 |
| **Linear drift** | Archival photos and footage only: slow constant pan, no easing | 5–12% of frame width per ~1 s | 13.42, 14.33, 54.75–61.75 |
| **Hold** | Near-still while a multi-word caption builds | <1 px/step | 0.25–1.50, 24.0–25.8 |

**Parallax:** the flow spread is highest in the puppet moments (45.9 axe → wide: 18.7; 62.5: 17.2; 61.17 street footage: 14.7; 9.25: 12.4; 12.08 cage drop: 9.4). In plain camera moves it is 1–4. So depth comes mainly from **layers moving on their own** (the cage, the platform, crowd heads sliding in), not from a multiplane camera.

## C. Puppet animation timings (measured in 12 fps steps)
| Moment | Action | Steps |
|---|---|---|
| 12.33–12.91 | the cage descends on the rope into frame and stops | ~7 steps (0.58 s), ease-out |
| 15.25–15.50 | the cage falls out of frame (the camera stays on the rope) | 3 steps |
| 16.41–16.58 | the rope snaps: the lower part drops, the upper part recoils | 3 steps |
| 21.08–21.50 | the building grows from the ground floor to 6 floors | **1 floor per step**, 6 steps |
| 22.91–23.33 | an orange bar climbs the building, counting floors 1 → 6, with a "6 floors" label | 1 floor per step |
| 28.16–28.58 | the cage drops in from the top between the two men, with a small bounce | 5 steps |
| 39.50–39.66 | Otis rises from below the platform edge (head → half → full) | **3 steps** |
| 40.5–41.5 | the platform rides up while the camera tilts down; crowd hats slide in at the bottom | ~12 steps |
| 43.0–43.9 | Otis's head looks down and nods (micro-motion) | ~10 steps |
| 45.25–45.66 | the axe rises (pose changes), then the swing happens inside the impact glitch | 5 steps + 2 glitch |
| 49.16–49.33 | the platform jolts down a few inches | 2 steps |

**Micro-motion:** characters aren't fully rigid. The worker hammers, Otis writes, Barnum's face and arms move, the archival street footage is real film. Stepped to 12 fps, AI image-to-video clips or rigged puppets both read as "animated photo".

## D. Transition inventory (exact)
| Type | Count | Frames |
|---|---|---|
| Hard cut on motion | ~25 | most cuts; the incoming shot is already at peak speed |
| Whip-through inside a set | ~8 | see B |
| **1-step whip frame** | 1 | 1.58: a single in-between frame of a different framing masks the cut from Otis to the axe |
| **Cloud wipe** | 1 | 5.33–5.58: a cloud layer crosses the frame over 3 steps while the camera cranes up, carrying the cut from 1854 to modern skyscrapers. Clouds then stay *in front of* the text |
| Impact glitch | 3 | 2.16/2.25, 45.75/45.83, 63.75/63.83: one negative step, then one red/cyan step; the axe is mid-swing before and fully swung after |
| White card | 3 | holds of 1.33 s, 2.92 s, 1.25 s; fully static, no camera move; text typed per syllable/word ("It's 1" → "It's 18" → "It's 185" → "It's 1854.") |
| Dip to black | 1 | 53.33 → 53.58 (3 steps down), white text "Three" alone on black for 1 step, B&W fades up over 53.66 → 53.91 (3–4 steps) while "Three years later" builds |
| Cut to black (end) | 1 | 67.33, held 1.42 s |

## E. Captions at frame level
- **Word sync:** each word appears on the step nearest its spoken start. Measured over 88 word pops: median offset **+0.003 s**, IQR −0.06 to +0.09 s, so within ±1 step.
- **Strip first:** the teal strip appears with the first word, already at the full width of its phrase (e.g. 23.66 "Why build" sits on a strip long enough for "Why build higher").
- **World-space:** strips are pinned to the set.
  - At 2.58, the earlier tags ("had a man", "cut the only cable") are still visible, small at the top of the tower, after the pull-back.
  - At 65.41, "one man on a platform" appears large mid-move and shrinks as the camera pulls out.
  - At 35.66, "New York's Crystal Palace" slides in from the right edge with the pan.
- **Lifespan:** a phrase stays until the cut, or until the camera moves it off-frame. There are no fade-outs.

## F. Recipe for rebuilding this in Remotion
```ts
// 1) on twos: every animation reads a stepped frame
const f = useCurrentFrame();          // render at 24 fps
const s = Math.floor(f / 2) * 2;      // all interpolate() calls use s, not f

// 2) snap-settle on each new framing (starts at peak speed)
const settle = interpolate(s - start, [0, 8], [0, 1], { easing: Easing.out(Easing.exp), extrapolateRight: "clamp" });
const scale = interpolate(settle, [0, 1], [1.45, 1.0]);   // pull-back 15–50%

// 3) whip-through: ease-in 3 steps (6 frames) → swap framing at peak → snap-settle 6 steps
// 4) captions live inside the camera transform (world space), and can sit below a foreground layer
// 5) puppet layers: 1 change per step (a floor, a can, a head-rise of 3 steps)
// 6) impact: 2 steps — invert(1), then a red/cyan channel split; the action jumps across it
```

---

# Part 3: how each animation is built (layer separation by motion)

**Method:** for every shot, I took dense optical flow at the moment of peak motion, then repeatedly fitted a similarity transform with RANSAC. Each fit finds one rigid layer (a group of pixels that pan/zoom together). Pixels no rigid layer explains are either non-rigid motion (people moving in real or AI video) or text popping in.
- Maps: `ref/layers/layer_map_*.jpg`. Each tile shows start frame | end frame | motion layers. Cyan/pink/green arrows are layers 1–3; red dots are unexplained pixels.
- Numbers: `ref/layers/layers_per_shot.txt`.

## The build system: 4 ingredients

### 1) Every still is split into 2–4 depth layers, even real archival photos
| Shot | Layers found (zoom/shift during the move) | What that means |
|---|---|---|
| 9.25 Otis seated | Otis + chair shift −24 px; shelves behind −14 px; far wall 0 | 3-plane parallax pan on one portrait |
| 5.75 skyscrapers | sky static; buildings tilt −15 px; clouds a separate layer at −8% zoom | clouds sit on their own plane in front of the text |
| 17.0 body on floor | wall static; beam + body zoom −10% | foreground props pushed out against a flat wall |
| 23.67 worker | worker zoom −20%; city behind −15%; sky static | 3-plane pull-back |
| 37.4 crowd tilt | crowd −20% zoom; tower −4% | crowd heads are a foreground plane |
| 47.3 "crowd screams" | crowd +12%; tower +10%; glass hall +5% | 3-plane push-in |
| 58.58 bridge (real photo) | railing slides 4 px; skyline static | **the real archival photo is cut into 2 layers** |
| 60.42 Chicago (real photo) | building slides (15, 9) px; sky static | building cut out from the sky |
| 61.17 Dubai | upper city −32 px; lower static | split horizontally into 2 planes |

So the camera never moves over a flat picture. Even the archival stills get a cut-out foreground.

### 2) Puppets: separate cut-outs animated on their own (rigid, on twos)
Otis rises from below the platform; the cage descends and later falls; the platform rides up and drops; the building stacks floors; the blueprint prop slides up into frame (9.5, +27 px); the rope snaps; the axe man swaps poses (raise → glitch → swung).

### 3) Non-rigid motion = real footage or AI image-to-video
- **Barnum (32.58):** chaotic flow over his face and arms (83% unexplained). He is animated like video, not a rigid cut-out.
- **Real archival film (57.25 NYC street, 59.75 Manhattan, 61.75 Shanghai):** people walk inside a frame that also pans. It's used flat, stepped to 12 fps, B&W.

### 4) Cards and real B&W photos stay flat
- White cards: 99% one static layer, only the text changes.
- B&W elevator photos (13.42, 14.33, 54.75, 56.0): one rigid layer (82–94%) panning linearly 7–8 px per 3 steps, no easing.

## What this means for our build
- **Cut-outs everywhere:** cut every image into 2–4 planes (fg props/people, subject, set, sky) and drive the camera so each plane zooms at a different rate. Foreground plane ≈ 1.3–2× the zoom change of the set; sky ≈ 0.
- **Puppets:** at least one per shot (something enters, rises, drops or stacks).
- **Real footage:** keep it flat, B&W/teal-graded, stepped to 12 fps, with a slow linear pan. Optionally cut out one foreground element (railing, building edge) for 2-plane parallax.
- **Text between planes:** put captions between planes when there's a natural occluder (cloud, chain, rope).
