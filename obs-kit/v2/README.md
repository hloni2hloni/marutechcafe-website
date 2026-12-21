# Maru Tech Cafe — OBS Streaming Kit v2 (Neon Dark-Glass)

A ready-to-import OBS Studio scene collection for streaming **Maru Tech Cafe**
on **Kick** — redesigned with a cohesive "Neon Dark-Glass" look, plus a new
**Gameplay** scene for streaming PC games with your phone as facecam + mic.

Built against OBS Studio **33**, **1920×1080 canvas @ 30 fps**. v1 is still live
at `/obs-kit/`; this v2 pack lives alongside it and overwrites nothing.

## What's in the kit

```
maru-obs-kit-v2/
├── README.md                          <- you are here
├── brand.md                           <- hex colours, fonts, spacing, safe areas
├── obs/
│   └── maru-tech-cafe-v2-scenes.json  <- the scene collection to import
├── overlays/
│   ├── top-bar.png / .svg             <- 1920x1080 transparent slim top bar
│   ├── facecam-frame.png / .svg       <- 480x270 PiP frame + LIVE tag
│   ├── lower-third.png / .svg         <- name + role card (2 lines)
│   ├── chat-alert.png / .svg          <- 360px-wide chat/alert column
│   ├── vignette.png / .svg            <- subtle corner vignette (optional)
│   ├── corner-accents.png / .svg      <- neon corner brackets (optional)
│   ├── scene-starting-soon.png / .svg <- full-frame backdrops (opaque)
│   ├── scene-brb.png / .svg
│   ├── scene-ending.png / .svg
│   └── logo/
│       ├── maru-logo-white.png        <- transparent, white mark
│       ├── maru-logo-red.png          <- transparent, brand-red mark
│       └── maru-logo-black.png        <- transparent, near-black mark
└── index.html                         <- contact-sheet preview of every asset
```

Overlays are PNG **with transparency** (RGBA) plus editable SVG sources. Scene
backdrops are opaque 1920×1080.

## 1. Where to drop the files

Extract `maru-obs-kit-v2.zip` anywhere permanent on the streaming PC, e.g.

```
C:\OBS\maru-obs-kit-v2\
```

Do **not** rename any file or folder — the scene collection references the
overlay PNGs by name, and OBS relinks them by filename.

## 2. Import the scene collection

1. Open OBS Studio.
2. **Scene Collection → Import**.
3. Select `C:\OBS\maru-obs-kit-v2\obs\maru-tech-cafe-v2-scenes.json`.
4. Click **Import**, then select the imported collection ("Maru Tech Cafe v2").
5. If OBS shows a **"missing files"** dialog: click **Search Directory** and
   point it at `C:\OBS\maru-obs-kit-v2\overlays\`. One click relinks everything.

You now have **5 scenes: Starting Soon, Live, Gameplay, BRB, Ending**.

## 3. Relink the phone webcam (DroidCam or Iriun)

The `Live` and `Gameplay` scenes each contain a source named
**"Phone Webcam (relink to DroidCam/Iriun)"** — a placeholder Video Capture
Device.

**Recommended transport: USB** (charges the phone, stable frames, lower
latency than Wi-Fi).

1. Install the PC client:
   - **Iriun** — https://iriun.com (free), or
   - **DroidCam** — https://droidcam.app (free) + (recommended) the DroidCam OBS
     plugin.
2. Install the matching phone app (Iriun Webcam or DroidCam).
3. Enable USB mode (one-time): phone **Settings → About phone → tap Build number
   7×** → **Developer Options → USB debugging ON** → connect a **data cable** →
   tap **Allow** (tick "Always allow").
4. In OBS, in the `Live` scene, double-click the **"Phone Webcam"** source →
   **Properties → Device** → choose the virtual camera (`Iriun Webcam` or
   `DroidCam Source 3`). The same source name is used in the `Gameplay` scene,
   so relinking it once in one scene applies the device; double-check both.
5. Landscape fills the frame; portrait letterboxes (side bars) — rotate the
   phone or use Transform → Fit to screen.

## 4. Relink the game capture (Gameplay scene)

The `Gameplay` scene has a source named **"Game Capture (relink)"**.

1. Select the `Gameplay` scene.
2. Double-click **"Game Capture (relink)"** → it grabs the current **fullscreen**
   game automatically (`capture_mode = any_fullscreen`).
3. If the game is borderless-windowed or OBS can't hook it, set **Mode →
   Capture specific window** and pick the game from the list. For some titles
   (Valorant, etc.) you may need the game running **before** opening OBS so the
   hook works.

The facecam frame ("Facecam Frame") is already positioned at 480×270 bottom-right
inside the "Gameplay" scene, layered over the webcam source.

## 5. Relink the microphone

The `Live` and `Gameplay` scenes contain **"Mic (Phone)"** with two filters:

- **Noise Suppression** — RNNoise, −30 dB
- **Noise Gate** — open −26 dB / close −32 dB, attack 25 ms, hold 200 ms, release 150 ms

In either scene's **Audio Mixer**, find "Mic (Phone)" → gear → **Properties →
Device** → choose the phone's audio device (`Iriun Webcam Audio` /
`DroidCam Virtual Audio`) or a USB/headset mic.

## 6. Kick stream settings

Kick accepts **H.264 / CBR** only.

| Field        | Value                                                              |
|--------------|--------------------------------------------------------------------|
| Service      | Custom...                                                          |
| Server       | `rtmps://fa723fc1b171.global-contribute.live-video.net:443/app`    |
| Stream Key   | from Kick → Creator Dashboard → Channel → Stream URL and Key       |

**Output (Advanced):** x264 (software), **CBR**, **6000 kbps**, keyframe **2 s**,
CPU preset `veryfast`, profile `main`.

**Audio:** 48 kHz, stereo; output audio **160 kbps** AAC.
**Video:** Base **1920×1080**, Output **1920×1080**, **30** fps.

> This PC has Intel HD 520 (no NVIDIA → no NVENC). Use **x264 (veryfast)**; if the
> CPU strains, try **QuickSync QSV H.264** (HD 520 has hardware H.264) and fall
> back to x264 if it errors.

## 7. Layout notes

- **Top bar** sits in the top ~93 px; keep the "LIVE ON KICK" / handle text tight.
  The right-side text is the site URL — if you want your Kick handle instead,
  edit the top `<text>` in `overlays/top-bar.svg` and re-render (or just edit
  the source and re-export).
- **Lower third** (Live scene only) sits at y 690–890, above Kick's bottom bar.
- **Facecam** (Gameplay) is 480×270 at bottom-right (40 px from edges). Some
  games put the minimap/ammo here — move the facecam left if it covers HUD (see
  `brand.md` safe areas).
- **Chat panel** is 360 px wide on the right and is **off by default** in the
  Gameplay scene (toggle the "Chat / Alerts (optional)" source to show it). It is
  visible in the Live scene.
- **Vignette + Corner Accents** are subtle edge effects; hide them in any scene if
  they interfere.

## Transport verdict: USB or Wi-Fi?

**Use USB.** It charges the phone, keeps frames stable, and adds less latency
(~50–100 ms vs ~150–400 ms on Wi-Fi). Wi-Fi drops frames and can't charge. See
the v1 README at `/obs-kit/README.md` for the full step-by-step; the setup is
unchanged.

> Unverified / flag: not tested against this exact phone or cable, and the phone,
> POS, and Kick account were left untouched per instructions. DroidCam/Iriun
> behaviour varies slightly by phone model and Android version.
