# Maru Tech Cafe — OBS Streaming Kit

A ready-to-import OBS Studio scene collection for streaming **Maru Tech Cafe** on
**Kick**, using your phone as webcam + microphone. Built against OBS Studio
**33.0.1** on Windows 10 (19045), Intel HD 520 graphics (no NVIDIA).

## What's in the kit

```
maru-obs-kit/
├── README.md                     <- you are here
├── brand.md                      <- hex colours, fonts, logo sources
├── obs/
│   └── maru-tech-cafe-scenes.json  <- the scene collection to import
├── overlays/
│   ├── top-bar.png / .svg        <- 1920x1080 transparent top bar + logo
│   ├── lower-third.png / .svg    <- lower-third card (speaker/title)
│   ├── chat-alert.png / .svg     <- chat/alert panel (right side)
│   ├── scene-starting-soon.png / .svg
│   ├── scene-brb.png / .svg
│   ├── scene-ending.png / .svg
│   └── logo/
│       ├── maru-logo-white.png   <- transparent, white mark
│       ├── maru-logo-red.png     <- transparent, brand-red mark
│       └── maru-logo-black.png   <- transparent, near-black mark
└── preview/
    └── index.html                <- contact-sheet preview of every scene/overlay
```

All overlays are PNG **with transparency** (RGBA) plus editable SVG sources.
The scene backdrops (Starting Soon / BRB / Ending) are opaque 1920x1080.

## 1. Where to drop the files

Extract `maru-obs-kit.zip` anywhere permanent on the streaming PC, e.g.

```
C:\OBS\maru-obs-kit\
```

Do **not** rename any file or folder — the scene collection references the
overlay PNGs by name, and OBS relinks them by filename.

## 2. Import the scene collection

1. Open OBS Studio.
2. Top menu: **Scene Collection → Import**.
3. Select `C:\OBS\maru-obs-kit\obs\maru-tech-cafe-scenes.json`.
4. Click **Import**, then select the imported collection (it appears as
   "Maru Tech Cafe" / the filename).
5. If OBS shows a **"missing files"** dialog: click **Search Directory** and
   point it at `C:\OBS\maru-obs-kit\overlays\`. One click relinks every overlay.

You now have 4 scenes: **Starting Soon, Live, BRB, Ending**.

## 3. Relink the phone webcam (DroidCam or Iriun)

The `Live` scene has a source named **"Phone Webcam (relink to DroidCam/Iriun)"**
— a placeholder Video Capture Device.

**Recommended transport: USB** (see "Transport verdict" below). Steps:

1. Install the PC client:
   - **Iriun**: download the Windows client from https://iriun.com (free), install it.
   - **DroidCam**: download the Windows client from https://droidcam.app (free),
     and (recommended) the **DroidCam OBS plugin**.
2. Install the matching phone app (Iriun Webcam or DroidCam) from the Play Store / App Store.
3. Enable USB mode (one-time setup):
   - Phone: **Settings → About phone → tap "Build number" 7 times** to unlock
     Developer Options.
   - **Settings → Developer Options → enable "USB debugging"**.
   - Connect the phone with a **data USB cable** (not a charge-only cable);
     when Android asks **"Allow USB debugging?"** tap **Allow**.
   - Open the phone app, then the PC client — it detects the phone over USB.
4. In OBS, select the `Live` scene and double-click the **"Phone Webcam"** source
   → **Properties** → **Device** dropdown → choose the virtual camera
   (`Iriun Webcam` or `DroidCam Source 3` / `DroidCam Virtual Webcam`).
   - If you installed the **DroidCam OBS plugin** instead, delete the placeholder
     and add a **DroidCam OBS** source (it connects over USB with better quality
     than the virtual-webcam driver).
5. (Optional) If the phone camera is used in **landscape**, the feed fills
   1920x1080. In portrait, it letterboxes (side bars) — rotate the phone, or in
   OBS right-click the source → Transform → **Fit to screen**.

## 4. Relink the microphone

The `Live` scene already contains **"Mic (Phone)"** with two filters applied:

- **Noise Suppression** — method **RNNoise** (suppress level −30 dB)
- **Noise Gate** — open −26 dB / close −32 dB, attack 25 ms, hold 200 ms, release 150 ms

Point it at your phone's audio:

1. In the `Live` scene, in the **Audio Mixer** panel find **"Mic (Phone)"**.
2. Click the gear icon → **Properties** → **Device** → choose the audio device
   the app exposes (`Iriun Webcam Audio` / `DroidCam Virtual Audio`), or your
   USB/headset mic if you prefer that.
3. Speak into the phone and check the level meter moves; adjust the noise-gate
   thresholds in **Filters** if your voice is cut off or background noise leaks in.

## 5. Kick stream settings

Kick only accepts **H.264 / CBR**. In OBS **Settings → Stream**:

| Field        | Value                                                              |
|--------------|--------------------------------------------------------------------|
| Service      | Custom...                                                          |
| Server       | `rtmps://fa723fc1b171.global-contribute.live-video.net:443/app`    |
| Stream Key   | from Kick → Creator Dashboard → Channel → Stream URL and Key       |

**Settings → Output** (switch Output Mode to **Advanced**):

| Field             | Value                                    |
|-------------------|------------------------------------------|
| Encoder           | x264 (software) — see note on QuickSync  |
| Rate Control      | **CBR** (Kick rejects VBR)               |
| Bitrate           | **6000 kbps** (max 8000)                 |
| Keyframe Interval | **2 s**                                  |
| CPU Usage Preset  | veryfast                                 |
| Profile           | main                                     |
| Tune              | zerolatency (optional)                   |

Audio (**Settings → Audio**): sample rate **48 kHz**, channels **Stereo**;
Output → Audio → bitrate **160 kbps** AAC.

Video (**Settings → Video**): Base (Canvas) **1920x1080**, Output (Scaled)
**1920x1080**, Common FPS Values **30**.

> Encoder note: this PC has **Intel HD 520 (no NVIDIA)**, so there is no NVENC.
> Use **x264 (veryfast)** — reliable and correct for a phone-webcam stream.
> If your CPU is under pressure, try the **QuickSync QSV H.264** encoder
> (Intel HD 520 has hardware H.264); enable it under Settings → Output →
> Encoder. If QSV doesn't appear or errors, fall back to x264.

## 6. Centre-safe layout

The kit keeps critical text inside the centre-safe area:

- Top bar sits in the top ~130 px.
- Lower-third card sits at y ≈ 690–990 (above Kick's bottom control bar).
- Chat/alert panel hugs the right edge (where Kick's own chat sidebar lives,
  so it never overlaps the webcam or the lower third).

When you type dynamic text (speaker names, titles), keep it inside the
lower-third card and above the bottom ~60 px.

## Transport verdict: USB or Wi-Fi?

**Use USB.** Concrete reasons, in order of importance:

1. **Charging** — USB charges the phone while streaming; a multi-hour stream
   will not survive on battery over Wi-Fi.
2. **Frame stability** — USB is a dedicated, constant-bandwidth link; Wi-Fi is a
   shared medium prone to dropouts, buffering and frame skips (worse on 2.4 GHz
   and whenever other devices use the network).
3. **Latency** — USB adds roughly 50–100 ms; Wi-Fi adds ~150–400 ms and varies.
4. **Setup friction** — USB is a one-time setup (Developer Options → USB
   debugging → data cable → Allow). Wi-Fi re-pairing/IP changes are recurring
   friction.

**Enabling USB (recommended path):**

- Unlock Developer Options: **Settings → About phone → tap "Build number" 7×**.
- **Settings → Developer Options → USB debugging = ON**.
- Use a **data cable** (not charge-only); a USB 3.0 / USB-C cable and a rear
  motherboard port give the most stable 1080p feed (USB 2.0 data cable is fine
  for 720p).
- DroidCam's USB mode additionally requires **adb** on the PC — the DroidCam OBS
  plugin bundles it; for Iriun no separate adb is needed (the client auto-detects).
- Tap **Allow** on the phone's "Allow USB debugging?" prompt and tick
  "Always allow from this computer" so it doesn't re-ask mid-stream.

**If you must use Wi-Fi instead:**

- Phone and PC on the **same network**, prefer the **5 GHz band** (2.4 GHz is
  too congested for stable video).
- Router within good range of both; minimize other traffic on that band.
- Keep the phone **plugged in to power** (charging via a separate charger or
  wireless pad), since Wi-Fi can't charge it.
- Re-check the phone's IP / re-pair if the connection drops after a router reboot.

> Unverified / flag: I have not tested against this exact phone or cable, and I
> have not touched the phone, the POS, or the Kick account (per instructions).
> DroidCam and Iriun behaviour varies slightly by phone model and Android
> version; the steps above are the documented, current behaviour of both apps.
