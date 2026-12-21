# Maru Tech Cafe — OBS Kit v2 Brand Reference

**Design direction: "Neon Dark-Glass".** One cohesive system, committed across
every asset: dark glass panels with a chamfered corner, a bright neon-red accent
edge, and a subtle 80px grid. No clip-art, no stock people, no AI faces — the
only imagery is the Maru logo mark. The neon red is the "cool" bright edge; the
brand reds below tie it back to the Maru identity.

## Exact hex colours

| Name            | Hex       | Use                                                        |
|-----------------|-----------|------------------------------------------------------------|
| Backdrop base   | `#0B0C12` | Full-frame scene backgrounds (Starting Soon / BRB / Ending) |
| Glass top       | `#1A1C28` | Glass panel fill, top stop (≈ 82–86% opacity)              |
| Glass bottom    | `#0E0F17` | Glass panel fill, bottom stop (≈ 72–80% opacity)           |
| Glass stroke    | `#FFFFFF` @ 10% | 1px inner edge on glass panels                        |
| Neon red        | `#FF2E3A` | Accent edge, glow, LIVE tag, corner brackets               |
| Brand red       | `#9B0B0C` | Solid red blocks / underline accents (from `--maru`)       |
| Brand red 600   | `#B50F10` | `--maru-600` (site accent)                                 |
| Brand red 700   | `#7E0809` | `--maru-700` (site dark accent)                            |
| Ink             | `#1A1A1F` | `--ink` (site near-black; used sparingly)                  |
| Text high       | `#FFFFFF` | Primary text / hero titles                                 |
| Text mid        | `#9AA0B4` | Secondary / subtitle text                                  |
| Text low        | `#5D6273` | Footer / tertiary text                                     |
| Grid line       | `#FFFFFF` @ 3.5% | 80px grid on backdrops                               |
| Vignette        | `#000000` @ 0→55% | Radial, transparent centre → dark corners            |

Brand reds (`#9B0B0C`, `#B50F10`, `#7E0809`) are unchanged from the live site.
`#FF2E3A` (neon) is a new *accent* for edges/glow only — it does not replace the
brand red for solid fills.

## Typography

Primary face is **Segoe UI** (ships with Windows 10 — renders natively in OBS
text sources with no extra install):

```
font-family: 'Segoe UI', -apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif
```

The baked PNGs in this kit were rendered on a Linux build host using **DejaVu
Sans** as the closest available stand-in (same approach as v1). Live, editable
text in OBS (Speaker Name, Segment Title) uses Segoe UI and matches exactly.

- Wordmark "TECH CAFE": 66 px, bold, letter-spacing 24 (backdrops) / 29 px, bold (top bar).
- Hero titles (STARTING SOON, THANKS FOR WATCHING): 78–84 px, bold.
- BRB hero: 260 px, bold.
- Subtitle / secondary: 28–34 px, regular, `#9AA0B4`.
- Footer: 22 px, letter-spacing 3, `#5D6273`.

## Spacing scale (4 px base)

`4 · 8 · 12 · 16 · 24 · 40 · 56 · 88 · 96 · 120 · 300`

- Top bar height: **88 px** (slimmer than v1's 132 px), neon underline at y 90–93.
- Corner brackets inset: **56 px** from each edge, 40 px arm length.
- Facecam window: **480 × 270 px**, margin **40 px** from right and bottom edges.
- Chat column width: **360 px**, right margin **24 px**, top at y **130 px**.
- Lower-third card: **1160 × 200 px**, left neon bar **6 px**.

## Where text must NOT go (safe areas)

### Kick player chrome

Kick's own web player overlays chrome on top of the stream for viewers. Keep
**critical** overlay text clear of these zones:

- **Top-left (y 0–110, x 0–420):** Kick "LIVE" badge, streamer avatar + name, and
  stream title. The top bar lives at the very top but keep its left text tight
  against the logo (x ≤ ~420) or it sits under Kick's title block.
- **Bottom (y 1010–1080, full width):** playback/progress control bar. Never put
  the lower third, chat header, or any text in this band.
- **Right edge:** on Kick desktop web, the chat sidebar is *outside* the video, so
  a 360px in-video chat column is safe; on mobile, Kick's chat is a toggle overlay.
  Our chat panel occupies the right 384 px (x 1536–1920) by design.

### Game HUD safe areas (game-dependent)

Different games place HUD elements differently; treat these as rules, not
guarantees:

- **Bottom-left (x 0–520, y 900–1080):** health/weapon/ammo bars in most shooters.
- **Bottom-right (x 1300–1920, y 880–1080):** minimap and ammo are common here.
  → The 480×270 facecam sits in this corner by default; if a game's minimap is
    hidden behind it, move the facecam left (or the game's HUD-safe option).
- **Top-right (x 1400–1920, y 0–200):** kill feed / notifications.
- **Top-left (x 0–300, y 0–200):** compass / map.
- **Centre-bottom (x 660–1260, y 900–1080):** chat / objective text.

**Rule of thumb:** the only baked overlays that sit over gameplay are the top bar
(top strip), the facecam frame (bottom-right, movable), the optional chat column
(right edge), and the vignette/corner accents (edges only, low opacity). The
lower third is only used in the "Live" (non-game) scene, so it never covers a
HUD. Do not place live text lower than y 1000.

## Logo

| File                      | Source                                              |
|---------------------------|-----------------------------------------------------|
| `overlays/logo/maru-logo-white.png` | white mark, transparent (used in bars/backdrops) |
| `overlays/logo/maru-logo-red.png`   | brand-red mark, transparent                   |
| `overlays/logo/maru-logo-black.png` | near-black mark, transparent                  |

White mark is used on every dark surface. Red mark is available for light
surfaces. Logo aspect is 475 × 384 (≈ 1.24:1) — keep that ratio when resizing.
