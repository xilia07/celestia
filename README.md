# CELestia — Explore the Universe Beyond Imagination

A cinematic, interactive 3D universe exploration platform. Fly through the Solar System, peel
planets open layer by layer, dive past black holes and nebulae, explore 6,400+ real exoplanets
from the NASA Exoplanet Archive, and run seven hands-on physics simulations in the **Cosmic Lab**
— all rendered in WebGL, all scientifically labelled.

```
npm install     # once (esbuild may need `npm.cmd rebuild esbuild` on locked-down Windows shells)
npm run dev     # development server on http://localhost:5173
npm run build   # tsc + production bundle into dist/
npm run preview # serve the production build
```

---

## What's inside

| Module | What it does |
| --- | --- |
| **Cinematic Intro** | GSAP-choreographed drift-through-space opening with per-character title reveal. Skippable at any moment (`SKIP INTRODUCTION`). Honors `prefers-reduced-motion`. |
| **Solar System** | The Sun, 8 planets, 7 dwarf planets, 13 major moons that orbit their parents live, the asteroid & Kuiper belts (instanced), and comet Halley with a physical anti-sunward tail. Full camera freedom: drag to orbit, scroll to zoom, click any planet to explore. |
| **Exoplanet Explorer** | Module 02 — a cinematic Milky Way map of 26 documented systems (TRAPPIST-1, Proxima Centauri, Kepler-186, Kepler-452…) plus three free-floating planetary-mass objects. Search, filter and sort the full 6,451-planet NASA snapshot, click a world to fly there and open a sourced dossier, compare up to three planets side by side, and ask **“could life exist here?”** with an interactive habitable-zone lab. Every surface is labelled as an artistic representation. |
| **Black Hole Experience** | Module 03 — **BEYOND THE EVENT HORIZON.** A general-relativity-inspired 3D hole with a doppler-beamed Keplerian accretion disk, photon shadow & ring, lensed star-dome, infalling particle streams and relativistic jets. Explore four mass classes + six documented holes (Sgr A*, M87*, Cygnus X-1, Gaia BH1, GW150914, Ton 618), a 10-chapter science encyclopedia, an SI-constant mass simulator spanning 10¹² kg → 10¹¹ M☉, a lensing lab with split-compare, a time-dilation clock lab, an x-ray "true horizon" reveal, and a six-stop guided approach journey. |
| **Cosmic Sound Laboratory** | Module 04 — **LISTEN TO THE UNIVERSE.** A real Web Audio sonification lab with 14 catalog items across 5 themes: 5 pulsars, 5 gravitational-wave events, 3 solar datasets (p-modes, the X9.3 flare, the sunspot cycle), the Planck CMB acoustic spectrum and the Perseus cluster pressure waveform. Full transport (play/pause/stop/seek/speed/volume/mute/receiver low-pass), waveform + 32-band spectrum analysis, four interactive 2D visualizer modes, a persistent 3D "listening post" scene, per-item scientific instrument panels that share the synthesizer's exact physics, and honesty labels stating everywhere that these are synthesized sonifications — **space is a vacuum: no item is a recording of sound travelling through space**. |
| **Discovery Flow** | Five phases on every world: **Approach → Dispersion → Origin → Profile → Future**. The "explosion" is an explicit display-engine visualization (never a real event): the planet peels into glowing particle waves over its true interior layers, then **reassembles in one piece** before the origin timeline, a measured-data profile with sources, and a sourced future timeline. A prominent **◂ RETURN TO SOLAR SYSTEM** button glides the camera back to the overview. |
| **Beyond the Known Universe** | Black holes (pure-dark horizon, doppler-beamed accretion disk, photon ring, jets, procedural lensing dome), nine recognizable nebulae (Orion, Carina, Ring, Crab, Horsehead, Helix, Cat's Eye, Pillars/Eagle, Coalsack), galaxies with real differential rotation (spirals, M87 elliptical, Laniakea web), an interactive spacetime fabric, and a wormhole scene — each with educational panels and an interactive twin-paradox time-dilation calculator. Clicking an object flies the camera to it; a single identity label appears on the selected object only. |
| **Cosmic Lab** | Seven simulations with live-updating readouts computed from real formulas: spacetime wells, size comparison, surface gravity jumps, Kepler orbits, planetary equilibrium temperature, stellar evolution, and gravitational lensing. Honesty labels everywhere: the 3D is a simplified model, the numbers are real physics. |
| **Cosmic Time Machine** | A cinematic 13.8-billion-year voyage from the Big Bang to the heat death — 13 science chapters, a scrubbable non-linear timeline, play/pause/reverse/speed controls, chapter jumps, era cross-fades, and a glass science panel with events, discoveries, references and explicit **prediction vs. speculation** labels for the deep future. |
| **Search** | `Ctrl / ⌘ + K` — fuzzy search across the whole registry, with featured suggestions and smart routing (scene bodies fly the camera there; info-only objects open their card). |
| **Sound** | Fully synthesized ambience + SFX via Web Audio (no audio assets). Off by default; toggled in the HUD. |
| **Guided Tour** | Optional (Settings) slow auto-tour of the Solar System with an on-screen stop control. |

## Built with

React 19 · Vite 6 · TypeScript (strict) · three.js r180 · React Three Fiber 9 + drei 10 ·
Zustand 5 · GSAP 3 · Framer Motion 12 · procedurally generated GLSL shaders (no texture assets) ·
Google Fonts: Orbitron / Space Grotesk (with system fallbacks).

## Architecture

```
src/
  data/            ← THE EXPANSION SEAM
    types.ts       CelestialBody, ScienceSpec, TimelinePoint, Source…
    solarSystem.ts Sun + 8 planets (origin/future/layers/facts/sources)
    dwarfs.ts      dwarf planets, major moons, small bodies & comet
    deepSpace.ts   black holes, nebulae, galaxies, dark matter/energy
    exoplanets.ts  TRAPPIST-1 system, Proxima b, Kepler-452b, constellations
    exoTypes.ts    Module 02 data model (archive rows, planets, filters, sort)
    exoNormalize.ts archive → typed planets, classification, habitable zone,
                   conservative habitability, systems, formatters
    exoNotes.ts    curated sourced notes, atmosphere evidence, rogue worlds
    exoLayout.ts   shared star-system / planet / rogue map positions
    holeData.ts    Module 03 — SI-constant physics engine (r_s, Hawking
                   temperature, evaporation, density, tides, dilation),
                   4 mass classes, 6 documented holes, 10 science
                   concepts, 6-step approach journey
    soundData.ts   Module 04 — sonification catalog (14 items, 5 themes),
                   measured parameters + sources, and the shared physics:
                   chirp formula, pulse profiles, p-mode comb, flare &
                   sunspot curves, Planck TT feature model, seeded RNG
    exoCore.json   featured 26-system / 81-planet subset bundled for the 3D map
    cosmicTimeline.ts  Module 01 — 13 chapters + 4 future epochs, palettes,
                       age formatting and the non-linear timeline mapping
    registry.ts    unified REGISTRY + searchRegistry()/featuredSuggestions()
  lib/
    scale.ts       educational scale laws + real physical formulas + approxNumber()
    audio.ts       Web Audio synth engine (muted by default)
    anchors.ts     engine-wide anchor registry for camera travel/follow
    exoApi.ts      NASA snapshot loader + optional live TAP refresh + cache
    sonification.ts Module 04 — the audio lab engine: deterministic Float32
                   synthesis (no audio assets), transport with enable gate
                   (play/pause/stop/seek/speed/volume/mute/receiver cutoff),
                   analyser graph (FFT 2048 → 32 log bands), dispose()
  state/
    store.ts       mode, discovery phases, travel, settings (localStorage), toasts
    uiStore.ts     beyond-module selection state
    timeStore.ts   deep-time rail, playback, direction, speed, future lane
    exoStore.ts    exoplanet catalog, filters, sorting, selection, compare, intro
    holeStore.ts   Module 03 — profile selection, mass, panels, journey,
                   lens-lab and dilation state, `holeDisplayRadius()` scale
    soundStore.ts  Module 04 — transport mirror (synced from `lab` via
                   lab.onTransport), enable gate, selection, viz mode,
                   panels, intro-seen (`celestia.sound.introSeen`)
  engine/
    UniverseRoot.tsx   one persistent WebGL canvas; mounts scenes lazily by zone
    bodies.tsx         BodyMesh: orbits, tilt, spin, glow, clouds, rings, layer reveal
    Html.tsx           screen-space DOM labels; deferred nested-root teardown
    labels.tsx         selected-object identity label
    CameraRig.tsx      GSAP travel + follow-lock + OrbitControls
    shaders.ts         noise/fbm body shader, glow, rings, star, nebula, disk, tunnel
    time/              CosmicTimeScene + procedural deep-time shaders
    exo/               ExoScene, ExoCamera, ExoSurface, ExoPreview, exoShaders,
                       glowTexture — Milky Way map, stars, orbits, rogue worlds
    hole/              Module 03 — HoleScene (shadow/disk/rings/jets/streams/
                       hotspots), HoleCamera (journey flights), holeShaders,
                       HoleLensEffect (screen-space lensing post-process)
    sound/             Module 04 — SoundScene: wave ridges, frequency-column
                       arc, particle updraft and signal core driven by the
                       live spectrum/level; renders in mode `sound`
    Starfield.tsx  solar/  ExoZone.tsx  beyond/  LabScene.tsx
  ui/
    Intro  HUD  SearchOverlay  DiscoveryOverlay  BeyondPanel  LabPanel
    TimeMachine + time/ (cinematic entry, timeline deck, science panel)
    exo/ (ExoExplorer, ExoIntro, ExoCatalog, ExoDetail, ExoCompare,
          ExoEducation, ExoDataBadge)
    hole/ (HoleExplorer, HoleIntro, HolePanels, HoleMassSim,
           HoleLensing, HoleTimeDilation, HoleApproach)
    sound/ (SoundExplorer shell, SoundIntro, SoundLibrary, SoundDeck
            — transport + scopes, SoundVisualizer — 4 modes,
            SoundStation — per-item instruments, SoundScience,
            sndCanvas animation helper)
    ConstellationCanvas  Toasts (+ warp overlay)  common (glass primitives)
```

**Adding a new celestial object needs no engine/UI code.** Append an entry to the relevant data
file (or load JSON at runtime), following `CelestialBody` in `data/types.ts`:

1. unique `id`, `name`, `type`, `zone` (`inner | outer | frontier | exo | info`),
2. `visual` (procedural preset: colors, seed, rings, tilt…, `radius` via `bodyRadius()`),
3. `orbit` (real period & eccentricity; scene radius via `orbitRadius()`),
4. `science` (measured values — use `moonsAsOf` for fast-changing counts, e.g. ~~"63 confirmed as of record date"~~),
5. `layers` / `origin` / `future` / `facts` / `research` where meaningful,
6. `sources` (NASA fact sheets, ESA archives, peer-reviewed work),
7. every changing or uncertain claim carries a `confidence`:
   `confirmed | model | theoretical | hypothetical`.

Search, routing, info cards and 3D pick-up all resolve through the registry automatically.

## The 3D visual engine — v2 upgrade notes

- **World-space detailed surfaces** (`engine/shaders.ts` v2): domain-warped rocky terrain with
  bump-sampled normals, latitude-banded gas giants with a drifting Great-Red-Spot, ice-giant haze,
  Earth with warped continents, ocean sun-glint, night-side city lights and a blue limb haze,
  cratered moons with shaded crater bowls, a granulating Sun with sunspots/penumbra, and
  independent faster-drifting cloud shells (jet-stream bands).
- **Visible rotation, honestly labelled.** Real rotation periods are kept in every data panel, but
  the *on-screen* spin is log-compressed (`visualSpinRate`, 24 h → ~32 s at 1× time scale) so Venus
  (243 d retrograde) and the 25-day Sun still visibly turn; retrograde signs are preserved.
- **Rings with a real planet shadow** — Saturn's rings sample density waves, Cassini-style gaps and
  a cylindrical planet-occlusion shadow computed per frame.
- **Controlled particle dispersion** — the exploded view is a deterministic, fully reversible
  point-shader system: particles peel off in staggered waves only during the *dispersion* and
  *origin* phases, then reassemble exactly as the profile opens. The planet is never harmed.
- **Nebulae are procedural artistic recreations** inspired by Hubble/JWST imagery — morphologies
  (annuli, pillars, silhouettes, filaments) are designed for recognition, not scientific
  reconstruction. The same goes for surfaces: no image textures are used anywhere.
- **Galaxies spin about their own centers** with Kepler-style differential rotation (inner stars
  overtake outer ones); the cosmic web overlay gently drifts.
- **Post-processing is quality-gated**: a mipmap Bloom (and antialiasing) turn on for
  medium/high; Low runs a lighter pipeline for weaker GPUs. The starfield dims softly while a
  discovery target is selected, so the object reads as the focus.

## Scientific-integrity policy

- No fabricated data. Values come from NASA/ESA fact sheets and mission pages; `sources` are rendered in-app.
- Every changing value carries an **"as of"** date; contested or model-based claims sit behind
  confidence tags, visible in every panel and timeline.
- **Planets are never shown becoming nebulae, white dwarfs or black holes** — the Future timelines
  explain that those are stellar-evolution outcomes, and use a dedicated explainer card.
- The "planet explosion" is labelled a controlled **visualization** in the UI itself, and the planet
  is shown reassembled while its profile is read.
- Planet surfaces, nebulae, galaxies and star fields are **procedural artistic recreations**, not
  image transfers; where morphology matters (Ring, Helix, Horsehead, Pillars…) the shape is matched
  to the published imagery, and panels carry the real measured values alongside.
- Real rotation and orbital periods are what the data shows; the visible spin rate is a labelled
  compression (`lib/scale.ts → visualSpinRate`) chosen so every world remains perceivable in motion.
- Simulations show their simplifications next to their controls (e.g. the thermal model excludes the
  measured greenhouse effect — with Venus's 233 K vs. 737 K reality spelled out).
- **Audio is mapped, never recorded.** The Cosmic Sound Laboratory synthesizes every sound from
  dataset parameters (sonification). Space is a vacuum — nothing is presented as a recording of
  sound travelling through space; the vacuum rule, the remap factors (×18 · ×42,000 · +57 octaves)
  and data-vs-synthesis attribution are printed on each instrument, and no audio can start before
  the user explicitly enables it.
- Distances and sizes use an **educational scale** (`a ↦ 15·a^0.45`, `d ↦ 0.4·√(d/12742 km)`) so the
  whole system stays explorable; the panels at city-real numbers, and the HUD states the compression.

## Performance & accessibility

- Three quality tiers (low/medium/high in Settings) drive DPR, geometry resolution, antialiasing,
  particle counts; only the active zone is mounted and disposed.
- Instanced asteroid/Kuiper belts, shared materials, explicit geometry/material disposal on unmount.
- Canvas throttles when the tab is hidden; ambient audio pauses too.
- `prefers-reduced-motion` shortens or disables: intro timeline, warp streaks, probe speeds.
- Everything is keyboard reachable; Escape closes overlays.

## Controls

| Input | Action |
| --- | --- |
| drag / scroll | orbit / zoom the free camera |
| click a planet, moon or its label | begin the discovery flow |
| `Ctrl / ⌘ + K` | search |
| `Esc` | close search / settings · close the Time Machine science panel |
| `SKIP INTRODUCTION` | jump straight to the Solar System |

### Cosmic Time Machine

| Input | Action |
| --- | --- |
| drag the rail | scrub the timeline — age, 3D environment and science panel update live |
| `Space` | play / pause the flow of time |
| `←` / `→` | previous / next chapter |
| `R` | reverse time |
| rail `Home` / `End` | Big Bang / end of the future lane |
| speed `0.5× … 4×` | playback rate |
| `PAST · 13.8 GYR` / `DEEP FUTURE` | switch lanes |
| chapter chips | cinematic chapter jump |
| `ⓘ INFO` / `Esc` | open or close the era panel |
| `✦ INTRO` | replay the cinematic entry |

### Exoplanet Explorer

| Input | Action |
| --- | --- |
| `EXO` HUD chip | enter Module 02 — cinematic intro, then the Milky Way map |
| click a star system or planet label | fly to the system; the host star and orbit path highlight |
| click a planet / catalog row | fly to the world, open its dossier, rotate the model |
| `Ctrl / ⌘ + K` | focus the exoplanet search with autocomplete |
| `W / O / H / R` chips | water candidates · ocean candidates · habitable-zone candidates · free-floating objects |
| filters panel | type, distance, discovery year, orbital period, equilibrium temperature, host star, measured radius |
| sort dropdown | featured, name, distance, discovery year, radius, mass, period, temperature |
| `＋` beside a result | add/remove it from the comparison (maximum three) |
| `COMPARE` | open the 3D size/mass/temperature/host comparison |
| `COULD LIFE EXIST?` | open the habitable-zone lab and the scientific-uncertainty brief (also `COULD LIFE EXIST?` in a dossier) |
| data badge | provenance, counts, retrieval timestamp, snapshot retry, optional live refresh |
| `REPLAY INTRO` | replay the cinematic entry |
| `#exo-map` | open the module with the intro skipped |

### Cosmic Sound Laboratory

| Input | Action |
| --- | --- |
| `SOUND` HUD chip | enter Module 04 — cinematic intro, then the lab |
| library card / `≡ LIBRARY` | load a sonification (synthesizes immediately, stays silent until enabled) |
| `▶ / ⏸ / ⏹`, `Space` | play / pause / stop the transport |
| timeline bar | seek — position reads out in audio seconds alongside the data transform notes |
| `0.5× … 2×` | playback speed |
| `────────` volume / `mute` | master volume and mute (visuals keep reacting: the analyser sits before the mute gain) |
| `RECEIVER · Hz LOWPASS` slider | low-pass tone shaping of the "receiver" (150 → 11,000 Hz) |
| `SPECTRUM / WAVEFORM / CIRCULAR / PARTICLE FIELD` | the four analyser-driven visualizer modes |
| `ⓘ SCIENCE` / `Esc` | open or close the science & sources modal |
| `⏵ ENABLE LAB AUDIO & PLAY` | the first click starts the AudioContext — nothing sounds before it |
| station panel | the instrument for the loaded item — pulse phase clock, chirp plot with merger/ringdown lanes, p-mode comb, flare lightcurve, sunspot curve, synthesized CMB map + Dℓ plot, Perseus ripple rings |
| `#sound` | open the module with the intro skipped |

## Credits & data sources

- NASA NSSDC planetary fact sheets (nssdc.gsfc.nasa.gov)
- NASA Solar System Exploration portal (science.nasa.gov)
- NASA Exoplanet Archive; ESA science missions & GAIA results
- JPL Small-Body Database (comets, asteroids)
- Event Horizon Telescope imagery (2019, 2022) for black-hole context
- Module 04 sonification data: ATNF Pulsar Catalogue (Manchester et al. 2005) + pulsar
  discovery papers; LIGO–Virgo O1–O3 event parameters (GW150914, GW151226, GW170817,
  GW190521, GW190814); SOHO/GOLF & MDI solar p-modes and NASA's ×42,000 sonification method;
  NOAA SWPC GOES X-ray record for the 2017 Sep 6 X9.3 flare; SILSO/SIDC international
  sunspot numbers 1749–2025; Planck 2018 TT angular power spectrum (A&A 641, A6, 2020) with
  the measured solar-system dipole (3.3628 mK, 370 km/s); Fabian et al. 2003 (MNRAS) Perseus
  ripples and NASA/Chandra's 2022 sonification approach
- Physically-correct figures & formulas: Kepler's laws, vis-viva, Stefan–Boltzmann equilibrium
  temperature, Lorentz factor, Schwarzschild radius, the leading-order gravitational-wave chirp
  formula `t(f) = (5/256)(GMc/c³)^(−5/3)(πf)^(−8/3)` — standard textbook/published physics.

CELestia is an educational visualization. It claims accuracy only where its confidence tags say
`confirmed` — everything else is a model, a theory, or a hypothesis, and says so.

---

## ROUND 2 — real photographic assets, horizontal Solar System, Nebula Explorer & the outward voyage

### Real texture & photo assets (no network calls at runtime)

All imagery is bundled locally and labelled in-app:

| Asset | Source | License |
| --- | --- | --- |
| Planet surface maps (Sun, Mercury, Venus atmosphere, Earth day + clouds + night, Moon, Mars, Jupiter, Saturn, Saturn ring strip, Uranus, Neptune) — 2k base + high-res LOD | [Solar System Scope textures](https://www.solarsystemscope.com/textures/) | CC BY 4.0 |
| Nebula photographs ×9 (kept in `src/assets/nebulae`, attribution per image in `src/data/nebulaImages.ts`) | NASA Image & Video Library (images.nasa.gov) + one ESO panorama for the Coalsack | NASA public-domain / CC BY 4.0 (ESO/H.H. Heyer) |

- Textures load lazily (only when a body mounts), live in a session cache, and the detail level
  increases with zoom: the selected body on **High** quality swaps in the high-res map
  (`src/lib/textures.ts`). Missing/failed file ⇒ the original procedural look remains — clearly a
  fallback, never a broken screen.
- Every nebula shows exactly **one authentic photograph** (each with its own credit, date, caption
  and source link), styled with a 3-D depth halo + parallax star layers. The prior all-nebulae
  procedural scene is no longer the main presentation.

### Horizontal Solar System

- All 8 planets now begin aligned on one orbital plane at angle 0 → the opening camera pose
  `(74, 42, 168)` aims between Mars and Jupiter, so the **Sun sits on the left and the planets run
  out to the right** like a textbook spread. Distances keep the labelled educational compression.
- Every orbit carries its label (**MERCURY ORBIT … NEPTUNE ORBIT, ASTEROID BELT, KUIPER BELT,
  OORT CLOUD**) — clicking a label or a highlighted orbit band opens a **region card** with the real
  perihelion→aphelion span, facts, discovery history, confidence tag and an explicit note telling
  which numbers are real and which are compressed (educational scale).
- The Kuiper Belt and a new **Oort Cloud shell** are clickable regions; Saturn's rings now sample
  the real SSS ring strip (C/B/A bands + Cassini Division) while staying shadowed by the planet.

### The Outward Voyage (7 levels)

`⟶ START THE 7-LEVEL VOYAGE` (bottom-right) runs Earth → Solar System → Nearby Stars → Milky Way
(with a pulsing **◉ SOL — YOU ARE HERE** marker) → Local Group → Laniakea & the Cosmic Web → the
Observable Universe. A breadcrumb strip tracks the current level, supports **BACK** one level and
direct jumps, and every hop pushes a toast spelling out the *real* distance and where the visuals
are compressed or schematic.

### Performance

- Textures are behaviour-gated: overview = 2 k maps; hi-res only for the selected body on High —
  no batch downloads, one lazy load per asset, session-cached.
- NebulaExplorer mounts only the one photograph; scene swaps dispose geometry/materials as before.

---

## MODULE 01 — the Cosmic Time Machine

`COSMIC TIME MACHINE` in the HUD opens a cinematic deep-time voyage. The entry overlay drifts
through the early universe behind the title **TRAVEL THROUGH TIME** — *“From the birth of the
universe to its distant future.”* Pick **BEGIN THE JOURNEY**, **ENTER AT THE PRESENT**, jump straight
to the first stars, or skip and keep the current position.

### The journey

Thirteen chapters, each with a summary, dated events, the underlying science, discoveries,
references and a confidence tag:

1. The Big Bang · 2. Cosmic Inflation · 3. The Particle Soup · 4. The First Atomic Nuclei ·
5. Recombination & the CMB · 6. The First Stars · 7. The First Galaxies · 8. Galaxies Assemble ·
9. The Milky Way Takes Shape · 10. Birth of the Solar System · 11. Birth of the Earth ·
12. The Present Universe · 13. Possible Future Cosmic Evolution.

Chapter 13 opens a second lane with four deep-future checkpoints: **Stellar Twilight**
(~100 Gyr), the **Degenerate Era** (~10¹⁴ yr), the **Black Hole Era** (~10⁴⁰ yr) and the
**Heat Death** (~10¹⁰⁰ yr). The scene follows along: expansion and plasma in the early universe,
the CMB shell, first stars, the cosmic web, spiral galaxies and the Milky Way–Andromeda merger,
protoplanetary formation with the young Sun and Earth, then white dwarfs, pulsars, black holes and
a sky that dims toward heat death.

### Time controls

The timeline is **non-linear by design**. Each chapter owns an equal stretch of the rail, and
cosmic age moves logarithmically inside each segment — so the first fraction of a second and the
10¹⁰⁰-year future are both explorable. The deck provides play/pause, forward/reverse, 0.5×–4×
speeds, previous/next chapter, direct jumps to all 13 chapters and 4 future checkpoints, lane tabs
and a draggable glowing rail. Keyboard: `Space`, `←`/`→`, `R`, `Home`/`End`, `Esc`. Playback flows
automatically from the present into the deep future and can be rewound all the way back.

### Scientific honesty

Every chapter carries a `confirmed | model | theoretical | hypothetical` confidence tag. The
deep-future checkpoints state their status explicitly — **model** for stellar fade, **theoretical**
for the degenerate and black-hole eras, **hypothetical** for heat death — and the heat-death panel
lists alternative endings (Big Rip, vacuum decay, cyclic universe) as unconfirmed. The 3D is a
labelled schematic: structures are not to scale and are not literal photographs of the past.
References for every chapter are rendered in-app.

### Code map

- `src/data/cosmicTimeline.ts` — chapter/epoch records, palettes, age formatting, `pastPosToAge` /
  `ageToPastPos`, future-lane mapping and `activeChapter`.
- `src/state/timeStore.ts` — rail position as the source of truth, playback, direction, speed,
  cinematic-entry persistence (`celestia.time.introSeen`).
- `src/lib/timeNavigation.ts` — chapter jumps and GSAP rail tweens.
- `src/engine/time/CosmicTimeScene.tsx` + `timeShaders.ts` — all procedural environments.
- `src/engine/Html.tsx` — the screen-space label renderer. It detaches the label element first
  and defers the nested React root's `unmount()` until after the R3F commit, avoiding React 19's
  synchronous-nested-root `removeChild` race when a whole scene's labels disappear.
- `src/ui/TimeMachine.tsx` + `src/ui/time/` — entry, deck, science panel.
- `src/styles/global.css` — the module's glass/HUD styling and responsive layout.

---

## MODULE 02 — the Exoplanet Explorer

`EXO` in the HUD opens **WORLDS BEYOND OUR SOLAR SYSTEM**: a cinematic entry over a procedural
Milky Way, then an interactive map of real planetary systems. The module shares the persistent
WebGL canvas, HUD, glass styling and GSAP camera language with the rest of CELestia.

### The entry

The cinematic overlay drifts through a star-dense Milky Way with glowing planetary systems, an
animated scan line and grid, and the title **WORLDS BEYOND OUR SOLAR SYSTEM**. It auto-dismisses
after ~10.5 s (4.5 s with `prefers-reduced-motion`), can be entered immediately, or replayed from
the header. Add `#exo-map` to the URL to skip it entirely.

### The map

The 3D scene renders **26 documented systems and 81 featured planets**, including TRAPPIST-1,
Proxima Centauri, Kepler-186, Kepler-452, Kepler-442, LHS 1140, K2-18, GJ 1214 and 55 Cancri.
Coverage spans rocky worlds, super-Earths, mini-Neptunes, Neptune-likes, hot Jupiters and gas
giants, with ocean and habitable-zone candidates highlighted. Three free-floating planetary-mass
objects — **PSO J318.5−22**, **CFBDSIR J214947−0403** and **WISE J085510.83−071442.5** — appear
separately and are explicitly marked as *not confirmed exoplanets*.

System positions start from each host's real RA/Dec, with distance compressed for legibility and a
relaxation pass that prevents label/planet overlap. `src/data/exoLayout.ts` is the single shared
source for every scene and camera position, so clicking a catalog row flies to exactly the node
that is rendered.

Labels themselves are decluttered in screen space: a small frame-throttled pass projects the real
DOM boxes and hides any label that would collide with a more relevant one (selection → hovered node
→ active system → richer/habitable systems first), so the map stays readable at every zoom. On
narrow or portrait viewports the overview camera pulls back along its own axis (capped at 2.6×)
instead of cropping the outer systems.

Clicking a star or planet:

1. glides the camera to the system with GSAP (interruptible by dragging),
2. highlights the host star and draws the planet's orbital path,
3. rotates the planet model in place,
4. opens a dossier with the measured record.

### The catalog

The full catalog contains **6,451 confirmed planets across 4,847 systems** from the NASA Exoplanet
Archive `pscomppars` table, plus the three free-floating objects. Search includes autocomplete and
is tolerant of typographic minus signs and case. Filters cover planet type, quick chips (water,
ocean, habitable-zone, free-floating), maximum distance, discovery-year range, maximum orbital
period, maximum equilibrium temperature, host-star name and “measured radius only”. Sorting offers
featured, name, distance, discovery year, radius, mass, period and temperature. The rendered list
is capped at 220 rows for performance; narrowing or searching still reaches every record.

### The dossier

Each world reports, where measured: radius, mass (minimum or true), density, equilibrium
temperature, insolation, orbital period, semi-major axis, eccentricity, inclination, discovery
year/method/facility, distance in light-years and parsecs, host-star type/temperature/mass/radius/
luminosity/age, and JWST/transmission-spectroscopy observation counts. Missing fields say
**“Not measured”** — they are never filled with an estimate. Derived values are labelled. Every
planetary surface carries an **artistic representation** label; exoplanets have no resolved
surfaces.

### Compare

Up to **three** planets can be compared at once. The modal renders each as a live 3D preview and
aligns relative radius, mass, equilibrium temperature, orbital period, host star, distance and
discovery data in a scrollable table. Empty slots can be filled from an inline search; mobile
layouts collapse the cards to a compact grid.

### “Could life exist here?”

The education modal is a structured, deliberately non-sensational brief:

- what a habitable zone is (and why it is not a promise of life),
- liquid water, atmospheres, stellar radiation and planetary conditions as separate filters,
- an interactive habitable-zone lab: choose a star and move a planet's orbital distance to see
  the conservative and optimistic flux boundaries,
- what astronomers **can** and **cannot** currently say,
- explicit uncertainty language.

No text implies life has been found. The banner above the lab says so directly, and every
habitability assessment in a dossier is marked as model-based. Atmosphere notes exist only for
well-studied worlds with published evidence and are labelled `detected`, `constrained`,
`inconclusive` or `unknown`.

### Data pipeline

```
npm run data:exo
```

rebuilds both data files from the NASA Exoplanet Archive TAP endpoint:

- `public/data/exoplanets.json` — full validated snapshot (6,451 planets, ~4.3 MB), cached by the
  browser and by `src/lib/exoApi.ts`;
- `src/data/exoCore.json` — the featured 26-system / 81-planet subset bundled into the app so the
  3D map renders before the full catalog arrives.

All three sources (snapshot, featured subset, live TAP) pass through the same normalizer in
`src/data/exoNormalize.ts`. The snapshot is fetched with `cache: 'force-cache'`; repeated mounts
reuse the in-memory promise. A failed snapshot falls back to the bundled subset and surfaces a
retry in the UI.

**Optional live refresh.** The NASA TAP endpoint does not send CORS headers, so direct browser
access is blocked. Development uses the Vite `/nasa-exo` proxy. For production, point
`VITE_EXO_API_URL` at an equivalent same-origin proxy:

```
VITE_EXO_API_URL=https://your-proxy.example/TAP/sync
```

Refresh from the data-provenance badge, or open the module with `?exoLive=1` to request a live read
after the snapshot loads. If the live read fails or is not configured, the validated snapshot
remains in use and the badge says so. The badge always shows the source, confirmed/system counts,
free-floating count, retrieval timestamp and any error.

### Scientific honesty

- Archive values are measured values; blanks remain **Not measured**.
- Classification (rocky, super-Earth, mini-Neptune, Neptune-like, hot Jupiter, gas giant) is
  derived from radius/mass and labelled as such.
- Habitable-zone membership uses stellar flux boundaries, not a claim of habitability.
- Curated notes quote their source and are used only for well-documented worlds; all other
  atmosphere and surface claims stay unknown.
- The three free-floating objects are kept separate from the confirmed exoplanet count.
- No surface, cloud deck or ring is presented as an actual image of the planet.

### Code map

- `src/data/exoTypes.ts` — the typed archive row, planet, system, filter and sort model.
- `src/data/exoNormalize.ts` — normalization, classification, habitable zone, systems, formatters.
- `src/data/exoNotes.ts` — curated sourced notes, atmosphere evidence and rogue-world specs.
- `src/data/exoCore.json` — featured subset for the 3D map.
- `src/data/exoLayout.ts` — shared system/planet/rogue positions and orbit geometry.
- `src/lib/exoApi.ts` — snapshot loader, live TAP client, cache and timestamps.
- `src/state/exoStore.ts` — catalog loading, filters, sorting, autocomplete, selection, compare,
  intro and view state.
- `src/engine/exo/` — `ExoScene`, `ExoCamera`, `ExoSurface`, `ExoPreview`, `exoShaders`,
  `glowTexture`: Milky Way backdrop, stars, orbits, labels, rogue worlds and camera flights.
- `src/ui/exo/` — `ExoExplorer` shell, cinematic `ExoIntro`, `ExoCatalog`, `ExoDetail`,
  `ExoCompare`, `ExoEducation`, `ExoDataBadge`.
- `src/styles/global.css` — the module's glass, map, modal and responsive styling.
- `scripts/build-exo-snapshot.mjs` — snapshot builder (`npm run data:exo`).
- `vite.config.ts` — `/nasa-exo` development proxy.

### Performance

The 3D map uses a featured subset rather than all 6,451 planets; the catalog is virtualised by a
220-row render cap. The full snapshot is fetched once and memoised. Procedural planet surfaces are
generated per type/seed and shared where possible. The scene disposes geometries, materials and
tweens on mode changes, and the existing quality tiers still control DPR and effects. Responsive
rules at 1320 / 1120 / 980 / 820 / 720 / 520 px reflow the header, catalog, dossier, comparison
and education layouts; modals scroll internally rather than overflowing the viewport.
## MODULE 03 â€” the Black Hole Experience

`HOLE` in the HUD opens **BLACK HOLE EXPERIENCE â€” BEYOND THE EVENT HORIZON** (`mode: 'bh'`),
the third first-class module. It shares the persistent WebGL canvas, HUD, glass styling and
GSAP camera language with the rest of CELestia, and follows the exo-module architecture:
its own store (`src/state/holeStore.ts`), its own scene (`src/engine/hole/`), its own UI shell
(`src/ui/hole/`) â€” Modules 01â€“02 are untouched.

### The entry

A deep-space drift from ~34 shadow-radii out, with the title revealing per-character over the
hole flying into view. The overlay auto-dismisses after ~10.5 s (4.5 s with
`prefers-reduced-motion`), can be entered immediately, or replayed via the types panel. Add
`#hole` to the URL to skip it entirely.

### The visual (and why the black disc is not the horizon)

The hole is a GR-inspired *visualization*, stated as such everywhere:

- the visible black disc is the **photon shadow** (radius âˆš27/2 â‰ˆ 2.598 r_s);
- the **true horizon** (1 r_s, 0.385 shadow units) hides inside it â€” the `HORIZON: SHOWN`
  header toggle x-rays the geometry in violet wireframe as an honesty feature;
- the accretion disk is a custom GLSL shader with **Keplerian differential rotation**,
  a **schematic temperature palette** (blue-white for stellar holes â†’ orange for supermassive,
  driven by mass), and **doppler beaming** computed against the camera position in disk-local
  frame â€” the approaching side brightens, as EHT images show;
- the star dome bends and piles into an Einstein-band schematically (bend amount follows mass);
- infalling particle streams spiral from beyond the disk edge toward the ISCO;
- M87* and Cygnus X-1 show relativistic jets; dormant holes (Gaia BH1, GW150914) render bare;
  sub-solar masses add a faint Hawking shimmer.

`holeDisplayRadius()` maps ~29 decades of mass (10Â¹Â² kg asteroid primordial â†’ 10Â¹Â¹ Mâ˜‰)
onto a compact display radius, so every mass class renders a coherent visual.

### Types & documented examples

TYPES lists the four profiles â€” **stellar** (confirmed), **intermediate** (model: the contested
missing rung), **supermassive** (confirmed), **primordial** (hypothetical) â€” with formation
pathways, ranges and signatures, each visualizable at its typical mass. Below them, six
documented holes fly the camera and re-tune the disk on selection: **Sgr A\*** (4.297Ã—10â¶ Mâ˜‰,
GRAVITY/EHT), **M87\*** (6.5Ã—10â¹, first imaged + jet), **Cygnus X-1** (21.2 Mâ˜‰, Miller-Jones
2021, feeding off a blue supergiant), **Gaia BH1** (9.62 Mâ˜‰, nearest known, dormant),
**GW150914 remnant** (62 Mâ˜‰, no disk â€” a barren relic), and **Ton 618** (~6.6Ã—10Â¹â° Mâ˜‰,
model-tagged). Confidence labels follow the CELestia honesty rules.

### Science encyclopedia

The SCIENCE chip (or the pulsing in-scene hotspots for event horizon / accretion disk /
gravitational lensing) opens a 10-chapter encyclopedia: event horizon, Schwarzschild radius,
accretion disk, singularity, gravitational lensing, spacetime curvature, Hawking radiation,
formation, mergers, and gravitational waves â€” each with explicit confidence framing.

### Mass simulator

One logarithmic slider (10Â¹Â² kg â†’ 10Â¹Â¹ Mâ˜‰, with preset chips from a 10Â¹Â² kg primordial
candidate through the Moon, Earth, Sun, Cygnus X-1, Sgr A*, M87* and Ton 618) drives every
value through the SI-constant engine in `src/data/holeData.ts`: Schwarzschild radius
(r_s = 2GM/cÂ²), shadow and horizon diameters, ISCO (3 r_s), photon sphere (1.5 r_s),
Hawking temperature, mean density inside the horizon, evaporation time (t âˆ MÂ³), and the
tidal stretch across a 2 m body at the horizon. The 3D visual rescales live; the panel
explains why r_s âˆ M, T âˆ 1/M, t âˆ MÂ³ and Ï âˆ 1/MÂ².

### Lensing lab

Its own WebGL canvas: a starfield bent by a screen-space deflection effect (âˆ 1/b, the
weak-field form of Î± = 4GM/cÂ²b) with a capture mask at the shadow and a photon-ring glow.
The MASS slider scales the lens self-similarly (shadow and bending grow together, as in
real GR); the VIEWING ANGLE slider re-positions the camera; orbit-drag moves azimuth;
and the mode chips switch **LENS ON / COMPARE SPLIT** (left half unbent) / **RAW SKY**.
The readouts state the teaching point that deflection at b = N shadow radii is
mass-independent (0.20 rad at 10 shadows, for any mass).

### Time dilation

Two matched SVG clocks run from one animation loop: a distant reference clock and a clock at
r/r_s set by the log slider, rotating at exactly dÏ„/dt = âˆš(1 âˆ’ r_s/r). Marker chips jump to
the horizon (dÏ„ â†’ 0), the photon sphere (57.7%), the ISCO (81.7%) and "far away"; a live
readout converts one near-hour into far-observer hours. The limitations panel states exactly
what is simplified: static observer (no orbital âˆ’3r_s/2r term), non-spinning Schwarzschild
geometry, exterior only, no doppler/disk motion.

### The approach journey

"THE APPROACH" drives a six-stop camera flight (in shadow radii: 12 â†’ 8 â†’ 5 â†’ 3.2 â†’ 2.75 â†’ 1.14,
i.e. ~20 r_s to the horizon) while the panel narrates: free fall with no felt pull, beaming
brightening, then the decisive **tidal table** â€” Î”g across a 2 m body at each stop computed for
the current profile *and* compared for Cygnus X-1 vs Sgr A* (fatal ~10â´ g vs negligible ~10â»Â² g
at 6 r_s), the ISCO, the photon sphere, and the horizon crossing. It is labelled an educational
reconstruction, not a live passenger simulation.

### Code map

- `src/data/holeData.ts` â€” SI constants engine + formatters, HOLE_CLASSES, KNOWN_HOLES,
  SCIENCE_CONCEPTS (with hotspot placements), APPROACH_STEPS, stepTidal().
- `src/state/holeStore.ts` â€” intro/selection/mass/panel/journey/lens/dilation state,
  `holeDisplayRadius()`, `closestKnownId()`.
- `src/engine/hole/` â€” `HoleScene` (dome, shadow, rings, disk, jets, streams, hotspots),
  `HoleCamera` (entrance, re-frame, journey, per-frame zoom bounds), `holeShaders` (disk,
  sky, stream, jet GLSL), `HoleLensEffect` (postprocessing Effect).
- `src/ui/hole/` â€” `HoleExplorer` shell (header, telemetry), `HoleIntro`, `HolePanels`
  (types + science), `HoleMassSim`, `HoleLensing`, `HoleTimeDilation`, `HoleApproach`.
- `src/styles/global.css` â€” the `bh-*` section (header, panels, modals, clocks, journey, lab).

### Scientific honesty

- Every screen states the visualization status: **"schematic, not a photograph."**
- Mass values are sourced (GRAVITY, EHT 2019/2022, Miller-Jones 2021, El-Badry 2023, LIGO O1);
  model-derived values (Ton 618, spin values) are tagged `model`.
- Primordial black holes are labelled hypothetical â€” none is observed.
- The black disc is explicitly the photon shadow; the true horizon is a separate reveal.
- Time dilation uses the exact Schwarzschild static-observer formula and lists its simplifications.


## MODULE 04 — Cosmic Sound Laboratory — Listen to the Universe (mode: `sound`)

A real Web Audio sonification laboratory, styled as a futuristic listening post. Fourteen items
in five themes are rendered to audio **in the browser, from the data**: pulsar radio pulse
trains, gravitational-wave chirps, solar oscillations and storms, the Planck CMB acoustic
spectrum, and the Perseus cluster pressure ripples. No audio files exist anywhere in this
module — every sample is synthesized in a Float32Array by `lib/sonification.ts` from the same
physics functions the scientific displays plot.

`HUD → SOUND` (chip label "SOUND", full label "COSMIC SOUND LABORATORY"). The global ambient
audio engine (`lib/audio.ts`) is a different, pre-existing system — Module 04's engine is
`lib/sonification.ts` and is entirely independent of it.

### The honesty rule (before anything else)

**Sound does not travel through the vacuum of space.** Nothing in this module is a recording of
sound propagating through space — the intro says so explicitly ("Space is silent — and that is
the point"), every visualizer class tag reads
`AUDIO: SYNTHESIZED SONIFICATION · NOT A RECORDING OF SOUND TRAVELLING THROUGH SPACE`, and each
item's panel documents exactly what was done to the data to make it audible (`transform`, plus
the confidence tag per CELestia policy). Where frequencies or times are remapped into human
hearing, the factor is printed on the instrument: ×18 / ×6 / ×16 for the pulsars, ×42,000 for
the SOHO solar method, +57 octaves for Perseus.

### The catalog (14 items)

| Theme | Items | Measured inputs (source) |
| --- | --- | --- |
| Pulsars | CP 1919 (B1919+21), B0329+54, the Crab, Vela, J0437−4715 | spin periods 1337.3011 ms / 714.519 ms / 33.3924 ms / 89.330 ms / 5.7531 ms (ATNF Pulsar Catalogue + discovery papers); pulse-rate rescaling factors stated in-app |
| Gravitational waves | GW150914, GW151226, GW170817, GW190521, GW190814 | chirp masses 28.6 / 8.9 / 1.188 / 103 / 5.94 M☉ (LIGO–Virgo parameter tables); chirp follows the leading-order formula `t(f) = (5/256)(GMc/c³)^(−5/3)(πf)^(−8/3)` — verified: GW150914 35→150 Hz ≈ 0.21 s (published in-band ≈0.185 s differs by the absent PN corrections), GW170817 24→400 Hz ≈ 100 s; ringdown `f_ring ≈ 15,500/M_rem Hz` |
| Solar | p-mode oscillations, the X9.3 flare (2017 Sep 6), the sunspot cycle | ν_max ≈ 3090 µHz, Δν = 135.1 µHz (SOHO/GOLF) with the published ×42,000 time compression; GOES-16 X-ray curve shape of AR 2673 (NOAA SWPC); SILSO annual maxima 1749→2025, with the Maunder-Minimum caveat and provisional C25 ≈ 155 |
| CMB | Planck 2018 TT angular power spectrum | anchor features: first peak ℓ ≈ 220 (Dℓ ≈ 5,860 µK²), second/third ≈ 537/815, damping tail; dipole removed 3.3628 mK (370 km/s); anchor interpolation labelled `model` — not a Boltzmann solver |
| Perseus | pressure waves in the cluster gas | ripple period ≈ 9.6 Myr (Fabian et al. 2003); note remapped +57 octaves to ≈ 475 Hz B♭ following NASA's Chandra sonification approach |

Every item also carries `honesty` text separating the measured quantity (the rhythm, the
frequency sweep, the lightcurve) from the synthesis choice (timbre, texture, modulation).

### What is in it

- **Cinematic intro** — "LISTEN TO THE UNIVERSE." over a live frequency-bar field; skippable,
  `#sound` in the URL skips it, and `celestia.sound.introSeen` in localStorage remembers it.
- **Enable gate** — the UI states that audio is OFF and asks for a click. The
  `AudioContext` is only created from the user's gesture (`⏵ ENABLE LAB AUDIO & PLAY`); until
  then the master gain is 0 and every visual still reacts to the analyser (which sits before
  the mute/master gains, so visuals never fake signal — they decay to zero when nothing plays).
- **Sound library** — the 14 items as catalog cards with datatype badges, accent colors and
  measured-value fields; selecting one synthesizes it immediately (silent).
- **The deck** — transport (play/pause/stop/seek bar/speed 0.5×–2×/volume/mute), the
  `RECEIVER` low-pass slider (150–11,000 Hz, a "tone filter" on the sonification), enable
  button, error readout, and two mini scopes (256-sample waveform + mini spectrum) driven by
  one rAF loop polling `lab` directly.
- **Visualizer** — a big canvas with four modes (SPECTRUM 32-band bars, WAVEFORM oscilloscope,
  CIRCULAR radial analyser, PARTICLE FIELD updraft), each reacting to the real analyser data
  and each carrying the sound-honesty class tag strip.
- **The station panel** — a scientific instrument per item that shares its physics with the
  synthesizer: pulsar phase clock + live waveform + pulse-intensity strip; GW chirp plot with
  the actual `t(f)` curve, merger and ringdown lanes; the solar p-mode comb (mode frequencies
  labelled in µHz), the flare GOES lightcurve with the synthesized burst train, the sunspot
  curve with a playhead year (1749→2025); the CMB with a synthesized sky map (dipole-removal
  slider, cached offscreen canvas), the Dℓ plot and the mapped frequency range; Perseus
  ripple rings, spacing set by the 9.6-Myr period.
- **Science & sources modal** — the vacuum-of-space explainer, per-theme science blocks, and
  the source list (ATNF, LIGO–Virgo, SOHO/GOLF, NOAA SWPC, SILSO/SIDC, Planck 2018,
  Fabian et al. 2003 / Chandra).
- **3-D listening post** — a persistent Three.js scene (`engine/sound/SoundScene.tsx`): wave
  ridges that swell with level, an arc of frequency columns fed by the live 32 bands, a
  particle updraft field and the signal core (the demodulated "signal body"); camera glides
  into the sound zone with the shared rig, zoom bounds included.
- **Keyboard** — `Space` toggles the transport, `Esc` closes the science modal; tab-hidden
  damps gain through `lab.setHidden(true)`.

### Code map

- `src/data/soundData.ts` — the data engine: `SonificationItem` catalog (fields, transform,
  honesty, confidence, sources), the pure physics shared by synthesis and displays
  (`chirpT`/`chirpF`/`chirpSpan`, `solarModeComb`, `solarModeEnvelope`, `flareFlux`,
  `sunspotSSN` + `SUNSPOT_MAXIMA` anchors, `cmbDlAt`/`cmbSpectrum` + `CMB_TT_FEATURES`,
  `CMB_DIPOLE_MK`), seed helpers (`mulberry32`, `seedFromString`), `KIND_LABEL`.
- `src/lib/sonification.ts` — the engine: per-kind Float32 synthesis builders (deterministic,
  seeded; 22,050 Hz mono, fade-normalized), the `SonificationLab` singleton with the enable
  gate, transport (play/pause/stop/seek/speed with playback-rate-safe position tracking,
  volume, mute), the pre-master analyser graph (FFT 2048 → 32 log bands, `bands()/wave()/
  level()` analysis API), `setHidden()` for tab throttling, full `dispose()`.
- `src/state/soundStore.ts` — zustand store mirroring `lab` transport via `lab.onTransport`,
  the enable flow, selection (`selectItem` → `lab.load`), viz mode, panel toggles,
  intro-seen persistence.
- `src/engine/sound/SoundScene.tsx` — the 3-D listening post; reads `lab` bands/level per
  frame; rendered by `UniverseRoot` for mode `sound`; `CameraRig` glides to
  SOUND_POSE (0, 11, 47) → SOUND_TARGET (0, 1, 0) with the zone's zoom bounds (10–120).
- `src/ui/sound/` — `SoundExplorer` shell (header, telemetry, class tag strip, keyboard,
  teardown → `lab.dispose()`), `SoundIntro`, `SoundLibrary`, `SoundDeck`, `SoundVisualizer`,
  `SoundStation`, `SoundScience`, plus `sndCanvas.ts` (the shared `useAnimatedCanvas` hook
  with DPR handling and reduced-motion awareness).
- `src/styles/global.css` — the `snd-*` section (intro, two-rail layout, deck, station,
  science modal, responsive breakpoints 1500/1240/980/700, reduced-motion rules).

### Scientific honesty

- **The vacuum rule is stated in the intro, the class tag strip, the science modal and every
  item's transform note**: a sonification is a *mapping of data into sound*, not a recording of
  space making noise.
- Frequency/time remaps (×18 etc., ×42,000, +57 octaves, multi-pole → frequency) are labelled
  where they are applied, with the measured numbers printed next to the audible ones.
- The CMB curve is a labelled anchor interpolation of the published Planck TT feature set —
  explicitly "not a Boltzmann solver"; the sky map is synthesized from selected ℓ-modes, not a
  copy of the Planck map.
- Sunspot values for the earliest cycles carry their own caveat ("value scale debated"), and
  C25's maximum is marked provisional.
- g-modes are not sonified (not robustly detected); the p-mode amplitudes/phases are labelled
  modelled while ν_max and Δν are measured.
- `AudioContext` never starts before the user's explicit click; on module exit `dispose()`
  closes the context and releases every resource.


## Module 05 — Stellar Evolution Lab — The Birth, Life and Death of Stars (mode: `star`)

A complete stellar-life simulator. The user configures a star (mass 0.08â€“60 Mâ˜‰ on a
logarithmic slider, metallicity 0â€“2.5 Zâ˜‰, documented presets), and the module plays the
star's whole biography as a cinematic, interactive timeline: molecular cloud â†’ protostar â†’
main sequence â†’ giant/supergiant stages â†’ death â†’ one of several remnants. Everything is a
one-zone model built from the published piecewise relations and labelled as such.

`HUD â†’ STAR` (chip label "STAR", full label "STELLAR EVOLUTION LAB").

### What is in it

- **Cinematic intro** â€” "EVERY STAR HAS A STORY." over a live collapsing molecular cloud
  (gas billboards + dust grains infalling). Skippable; `#star` in the URL skips the whole
  sequence.
- **Birth settings** â€” mass slider (published Mâ€“L relations react live: lifetime, radius,
  surface temperature, luminosity), metallicity with Population I/II/III notes, and eight
  documented presets (TRAPPIST-1, Proxima, the Sun, Sirius A, Vega, Betelgeuse, Rigel, an
  O5 V star).
- **Two pathways, honestly soft** â€” below ~8 Mâ˜‰ the star follows Path A (red giant branch â†’
  AGB â†’ planetary nebula â†’ white dwarf); above it follows Path B (massive O/B sequence â†’
  supergiant â†’ advanced burning â†’ collapse â†’ supernova â†’ neutron star/pulsar or black hole).
  The UI repeatedly states that the boundaries are rules of thumb that shift with
  metallicity and rotation â€” never fixed cliff edges.
- **Timeline deck** (bottom centre) â€” play/pause, reverse, 0.25Ã—â€“4Ã— speed, prev/next, and
  clickable stage chips whose widths follow each stage's true log-duration ("story time"
  ruler: seconds of collapse and gigayears of fusion share one rail, with true durations
  labelled everywhere). A `T + age` readout tracks the playhead.
- **Stage dossier** (bottom left) â€” what is happening, the physics, the nuclear reactions,
  start age, duration, live interpolated radius/temperature/luminosity, a MODEL honesty
  footnote on the main-sequence stages, and a "what happens next" line.
- **Comparisons** â€” six bodies (red dwarf, the Sun, O5 V, red giant, white dwarf, neutron
  star) in a sourced table; red dwarf/Sun/O5 rows can be loaded into the simulator.
- **Destiny explorer** â€” an intro note plus interactive mass picker that maps mass â†’ most
  likely remnant (white dwarf / neutron star / black hole) with soft-boundary notes, and six
  destiny cards (white dwarf, neutron star, pulsar, black hole, planetary nebula, supernova
  remnant) each with a documented example.
- **The Sun's future** â€” a dedicated case study: present facts, the SchrÃ¶der & Connon Smith
  style timeline (subgiant â†’ red giant â†’ RGB tip â†’ AGB â†’ white dwarf), and an explicit
  "what we do not know" list (RGB mass loss, Earth's engulfment uncertainty, rotation,
  3-D mixing).
- **Science & sources** â€” a modal with the honesty notes and the reference list
  (Kippenhahn & Weigert; Schaller et al. 1992; Woosley, Heger & Weaver 2002; Heger et al.
  2003; SchrÃ¶der & Connon Smith 2008; Eker et al. 2018).
- **3-D scene** â€” one node graph morphs continuously with the timeline: collapsing cloud
  billboards + dust parallax, protoplanetary disk + bipolar protostellar jets, an ignition
  flash, the evolving star itself (granulated, limb-darkened, blackbody-coloured surface
  whose radius/temperature/pulse come from the model), corona halo, planetary-nebula and
  supernova shells, white-dwarf embers, a pulsing pulsar lighthouse with magnetic beams, and
  a black-hole outcome with hot ring. The camera re-frames at every stage transition and on
  timeline jumps, with zoom bounds tracking the star's true (log-mapped) size.

### Code map

- `src/data/starData.ts` â€” the physics engine: piecewise main-sequence relations
  (`msLuminosity` capped at Eddington, `msLifetime` = t âˆ M/L, `msRadius`, `msTemperature`),
  Kelvinâ†’RGB colour, `pathwayFor`/`outcomeFor` (soft boundaries, explicitly labelled),
  `stagesFor`/`stageAt`/`timelineWeights`/`starMoment` (per-mass stage resolution +
  "moment" interpolation), the Sun datasets, comparisons, destinies, science notes with
  references, `starDisplayRadius` (log-mapped scene scale).
- `src/state/starStore.ts` â€” configuration (mass/metallicity), the timeline playhead
  (0..1 on the stage-weighted ruler), playback controls (speeds, reverse, `advance(dt)`
  wrap-around sweep), stage jumps (with camera re-fly counters) and the panel toggles.
- `src/engine/star/` â€” `StarScene` (cloud, protostar, evolving star, corona, shells,
  remnants, per-frame `advance`), `StarCamera` (entrance flight, per-stage re-framing,
  zoom bounds), `starShaders` (STAR, CORONA, CLOUD, JET, NEBULA, DUST GLSL).
- `src/ui/star/` â€” `StarExplorer` shell (header, chips, telemetry), `StarIntro`,
  `StarTimeline` (deck + stage dossier), `StarPanels` (birth settings, comparisons,
  destiny explorer, Sun's future, science modal).
- `src/styles/global.css` â€” the `st-*` section after the `bh-*` section.

### Scientific honesty

- Every one-zone formula is labelled **MODEL** in the UI; real stars are multi-zone 3-D
  simulations.
- Mass-fate boundaries (~8 Mâ˜‰ / ~20 Mâ˜‰) are presented as soft, metallicity- and
  rotation-dependent rules of thumb â€” in the story copy, the destiny intro, the birth
  settings note and the science modal.
- The timeline rail is explicitly "logarithmic story time": compressed by design, with the
  true durations quoted in text at every stage.
- The Sun's future carries named uncertainties (RGB/AGB mass loss, Earth engulfment,
  rotation, mixing assumptions) rather than a single confident narrative.
- No image is ever presented as a photograph: the class tag reads
  "VISUAL: ONE-ZONE STELLAR MODEL Â· LOG STORY TIME Â· NOT A PHOTOGRAPH".

