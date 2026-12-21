# Maru Tech Cafe — Brand Reference

All values below were pulled from the live site **https://marutechcafe.co.za**
(CSS custom properties in the page's inline `<style>` block, plus the logo files
it references). Nothing here is invented — no taglines, prices or certifications
were added.

Source: https://marutechcafe.co.za
Secondary reference: https://b2b.marutechcafe.co.za

## Exact hex colours

| Name              | Hex       | Source                     |
|-------------------|-----------|----------------------------|
| Primary red       | `#9B0B0C` | `--maru`                   |
| Red accent        | `#B50F10` | `--maru-600`               |
| Dark red          | `#7E0809` | `--maru-700`               |
| Soft red tint     | `#FBEEF0` | `--maru-soft`              |
| Ink (near-black)  | `#1A1A1F` | `--ink`                    |
| Secondary text    | `#56565E` | `--ink-2`                  |
| Muted text        | `#7A7A83` | `--muted`                  |
| White (background)| `#FFFFFF` | `--bg`                     |
| Off-white         | `#F7F7F9` | `--bg-soft`                |
| Border line       | `#ECEFF1` | `--line`                   |
| Accent green      | `#127925` | inline (CTA / WhatsApp)    |
| Corner radius     | `16px`    | `--radius`                 |

## Typography

The site uses a single font stack (inline `<style>` on the homepage):

```
font-family: 'Segoe UI', -apple-system, 'Helvetica Neue', Roboto, Arial, sans-serif
```

- **Segoe UI** is the primary face and ships with Windows 10, so the OBS text
  sources (Speaker Name, Segment Title) are set to `Segoe UI` and will render
  natively on the streaming PC with no extra font install.
- Note: the *baked* overlay PNGs in this kit were rendered on a Linux build host
  using **DejaVu Sans** as the closest available stand-in. For live, editable
  text in OBS, Segoe UI is used and matches the brand exactly.

## Logo

The logo is the site's own mark (a circular symbol above the "MARU" wordmark).

| File                         | Source URL                                        |
|------------------------------|---------------------------------------------------|
| `maru-logo.png` (original)   | https://marutechcafe.co.za/img/maru-logo.png      |
| `hero-light.png` (site hero) | https://marutechcafe.co.za/img/hero-light.png     |
| `pbx-logo.png` (PBX logo)    | https://marutechcafe.co.za/img/pbx-logo.png       |

The three transparent variants shipped in `overlays/logo/` were derived from the
original `maru-logo.png` (white background made transparent, then tinted):

- `maru-logo-white.png` — white mark, transparent background (for dark bars/backdrops)
- `maru-logo-red.png`  — brand-red (`#9B0B0C`) mark, transparent background
- `maru-logo-black.png` — near-black (`#1A1A1F`) mark, transparent background

## Real site facts used in the scene backdrops

- "Internet Cafe & Document Studio" (footer: "Internet cafe & document studio, South Africa.")
- "Printing · scanning · CVs · web · business services" (footer)
- "Open 7 days · 08:00 – 20:00" (site header)
- WhatsApp: 065 742 1060 (site footer)
- Site URL: marutechcafe.co.za
