# Remotion Card Split Replica

A clean, modular Remotion implementation of the **"One Card Splits into Two Categories" (一张卡拆成两类｜分类对比动效)** motion graphic.

## Specs

- **Resolution**: `1280 × 720` (16:9)
- **Frame Rate**: `30 fps`
- **Duration**: `87 frames` (`2.9 s`)
- **Composition ID**: `CardSplitReplica`

## Visual Elements & Animation Beats

1. **Starfield Background**: Dark vertical gradient (`#000000` → `#202020`) with deterministic drifting and twinkling star particles.
2. **Persistent Top HUD**: Pill badge (`风险价差`) and condensed italic English subtitle (`RISK GAP`).
3. **Sub-Headline Pill**: `错误 ≠ 同一种风险` fades in and settles from `1.20×` zoom-out (`f=0..35`).
4. **Card Split Transition (`f=45..62`)**:
   - Single centered card (`错误`) shrinks and slides left into a muted card (`错误 / 多 · 可撤回 / LOW REVERSAL COST`).
   - Highlighted right card (`少 · 高代价 / HIGH CONSEQUENCE`) emerges from behind, slides right with multi-layer purple glow, brief character-decode reveal, and a gentle breathing emphasis pulse (`f=61..80`).
   - Center accent text (`两种错误`) powers on with an 11-frame neon-flicker sequence (`f=44..54`).
5. **Timed Subtitles**: Hard-cut captions with thick black outline stroke (`paint-order: stroke fill`).
6. **Bottom Chapter Progress Bar**: Six equal chapter segments with active highlight and smooth progress advancement.
7. **Scene Fade-Out (`f=81..86`)**: Stage elements fade out smoothly while the HUD, starfield, and chapter bar persist.

## Getting Started

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run dev
# or
npx remotion studio
```

### Render MP4

```bash
npm run render
# or directly
npx remotion render CardSplitReplica out/replica.mp4
```

### Typecheck

```bash
npm run typecheck
```

### Customize Props

All copy, subtitles, chapters, and progress bar bounds are schema-validated via Zod (`src/types.ts`) and can be overridden with `--props`:

```bash
npx remotion render CardSplitReplica out/custom.mp4 --props='{"topBadgeZh":"风险价差","topBadgeEn":"RISK GAP"}'
```
