# SK Vision XR 6: Immersive Reality

**A phone-first spatial entertainment and mixed reality experience**

Mobile mixed-reality-style workspace with tracked hand interaction, dual-eye headset rendering, interactive spatial windows, a voice assistant, immersive environments, games and desktop browser streaming.

[**Launch SK Vision**](https://dhruvsaini7838.github.io/vision/) · [**GitHub repository**](https://github.com/Dhruvsaini7838/vision) · [**Desktop screen casting**](https://dhruvsaini7838.github.io/vision/cast.html)

| Release | Platform | Development and maintenance |
| :--- | :--- | :--- |
| XR 6 | Browser-based, iOS and Android | **Dhruv Saini** |

## Contents

- [Features](#features)
- [Getting started](#getting-started)
- [Hand interaction](#hand-interaction)
- [Window management](#window-management)
- [Headset calibration](#headset-calibration)
- [Jarvis voice control](#jarvis-voice-control)
- [Browser and media](#browser-and-media)
- [Immersive environments and games](#immersive-environments-and-games)
- [How it works](#how-it-works)
- [Installation and deployment](#installation-and-deployment)
- [Testing and limitations](#testing-and-limitations)
- [License](#license)

## Features

### Spatial interface

- Smartphone mode and landscape dual-eye VR headset mode.
- Camera passthrough with floating interface panels and procedural 3D objects.
- Interactive Home dashboard with large, high-contrast controls, application categories and paginated menus.
- Movable and resizable windows, a spatial keyboard, drawing tools and workspace persistence.
- Permanent Home, Close, Clear, Centre, Auto and Mic recovery controls.
- Local optical settings, optional stereo depth and automatic startup comfort presets.

### Natural interaction

- **Point and hold (default):** Aim the tracked index finger at a control and hold steady until the circular dwell indicator completes. No pinch or double-click is required.
- **Window movement:** Hold the Move control, shift the pointer to the desired position, then hold still to drop.
- **Window resizing:** Smaller, Larger, Maximise/Restore size, Minimise and Close actions on each spatial window.
- **Air double-click:** Optional legacy selection by bending and straightening the index finger twice.
- **Double pinch:** Aim, pinch and release twice on the same target.
- Stable target selection, first-click feedback, fresh-frame checks and gesture cancellation when tracking is lost.
- Optional screen double-tap, screen single-tap, head-gaze dwell, classic pinch and compatible Bluetooth gamepad or keyboard input.
- Dwell uses fresh camera samples, requires a stable target, and locks after activation until the pointer moves away. No automatic dwell selection in either air double-click mode.

### Entertainment and productivity

- Native browser-based workspace and a remote interactive desktop browser panel.
- Official YouTube link playback in phone mode, explicit search routes, approved desktop tab casting and interactive browser streaming.
- Local videos, direct HTTPS video URLs, public PeerTube video search and playback, flat side-by-side 3D, monoscopic 180° and 360° video modes.
- Nine detailed procedural immersive environments, camera passthrough, starfield and custom 2:1 panorama import.
- Eight seated 3D games, plus the six legacy arcade games and balloon pop.
- Automatic, Performance, Balanced and Ultra graphics presets; locally cached app shell when service worker installation succeeds.
- Jarvis voice commands, application launcher, clocks, weather and other utility panels.
- In-headset address entry, browsing controls and virtual keyboard.

## Getting started

### Requirements

- A modern smartphone with a camera-capable, WebGL-compatible browser.
- Safari on iPhone or Chrome on Android is recommended.
- A phone-based VR headset for dual-eye mode, with rear camera access if using hand tracking.
- Internet access for initial hand-tracking model downloads and online services.
- A Windows, macOS or Linux computer only if using the interactive desktop browser or desktop screen casting.

### Launch

1. Visit [SK Vision](https://dhruvsaini7838.github.io/vision/) on the phone.
2. Hold the phone horizontally and enable screen rotation.
3. Choose **Point and hold (recommended)**, the default selection method.
4. Select **VR Headset Mode**, grant rear-camera permission and allow motion access if requested.
5. For voice control, physically enable Jarvis and grant speech permission before putting the phone in the headset. Wait for the hand-tracking model to load and centre the phone inside the headset.
6. Point at a menu tile and hold the index finger steady until the progress ring completes.

For use without a headset, choose **Smartphone Mode**. For use without a camera, choose **VR without camera**. Hand-based modes fall back to head-gaze dwell; screen and external controls are also available.

Use the headset seated in a clear space. Camera passthrough is not a reliable tool for navigating obstacles. Do not use the experience while walking, driving or operating equipment. Stop if the view causes discomfort.

## Hand interaction

### Point and hold

1. Aim the index finger at the desired tile or toolbar control.
2. Keep it steady for the configured dwell time (0.9 seconds by default).
3. The green ring fills and the target activates once.
4. Move away before selecting another option or repeating the same action.

Only fresh hand-tracking samples advance the timer. Large pointer movement, losing the target or losing tracking cancels incomplete progress. After activation, a movement latch prevents a new menu from triggering beneath a stationary finger. Adjust Hold longer or Hold shorter in Home > Controls (next page), or use the dwell setting in advanced calibration.

### Air double-click (optional legacy mode)

1. Extend the index finger and point at the desired option.
2. Bend and straighten the index finger as if clicking a mouse.
3. The first click arms the target and highlights the selected tile.
4. Repeat the movement on the same target within approximately 1.8 seconds to confirm.

The pointer stays locked during the finger bend to reduce accidental targeting of nearby buttons. A pointing finger alone will not click. A long-held bend, missing tracking frames or a change to a different target cannot complete a valid click pair.

Keep the hand in the rear camera's field of view, with good lighting and minimal motion of the whole hand. A visible bend and release is needed; moving a straight index finger up and down is not the same gesture.

### Alternative controls

| Control | How to use |
| :--- | :--- |
| Point and hold | Aim the index finger and hold steady until the ring fills. |
| Double pinch | Point, pinch thumb and index finger, release, then repeat. |
| Screen double-tap | Tap the same target twice within approximately 1.2 seconds. |
| Screen single-tap | Select directly with a physical screen tap. |
| Head gaze | Hold the centre reticle on a target for the configured dwell interval. |
| Classic pinch | Use a single intentional pinch-and-release; includes legacy drawing and dragging gestures. |
| Bluetooth controller | A confirms the centred selection and B returns Home, when supported by the browser. |
| Bluetooth keyboard | Enter/Space confirms, M or Escape returns Home. |

Change the input method from **Home > Controls**.

### Recovery controls

| Button | Function |
| :--- | :--- |
| Home | Return to the dashboard. |
| Close | Close the active menu, window, game or selected 3D object. |
| Clear | Remove workspace objects, close windows and clear in-app drawings. |
| Centre | Reposition the view and menu. |
| Auto | Restore the neutral optical preset. |
| Mic | Enable or disable Jarvis. |

The bottom recovery strip accepts physical taps independently of hand tracking. The spatial dock includes Home, Windows, Close and Centre. The Home menu also provides Clear and other recovery actions.

## Window management

Every supported spatial application window has a title-bar Move control and a toolbar with Smaller, Larger, Maximise, Minimise and Close.

### Drag and drop without pinching

1. Point and hold on **Move** in the window header or toolbar.
2. Move the pointing finger in the desired direction. The window follows, keeping its original relative offset.
3. Once the window is in the desired location, hold the finger still for about one second. A progress ring completes and the window is placed.
4. The window stays at the chosen location. Move the pointer away before the next selection.

The initial Move selection cannot immediately place the window. A distinct displacement is required. To cancel, point and hold at **Cancel move** in the spatial dock; losing hand tracking for an extended moment also cancels and returns the window to its original location. Head-gaze mode supports the same Move-and-hold workflow using head movement.

### Resize, maximise and minimise

| Action | Function |
| :--- | :--- |
| Smaller | Decrease the window size gradually. |
| Larger | Increase the window size within the visible viewport. |
| Maximise | Centre the window and expand it to fit the available field of view. |
| Restore size | Restore the prior position and size after maximising. |
| Minimise | Hide the window without closing it. |
| Windows | Show open and minimised windows; hold Restore to bring a window back. |
| Close | Close a window. |

Workspace positions and supported window preferences are stored locally. The renderer limits windows to sensible dimensions in the headset; this is not room-scale positional tracking.

## Headset calibration

The first launch applies the XR4 comfort profile, matching images in both eyes, neutral offsets, larger UI surfaces and a 58-degree vertical field of view.

To refine alignment:

1. Open **Home > Calibrate > Auto clarity**.
2. Use the alignment grid and adjust the horizontal separation, vertical position and individual eye offsets.
3. Refine field of view, scale and lens distortion only as needed.
4. Close calibration to return to the workspace. Settings are stored locally in the browser.

Matching-eye mode reduces software-induced binocular disparity by displaying the same centre view in both eyes. Advanced calibration allows optional stereoscopic rendering.

Physical lens focus, lens spacing and phone placement must be adjusted on the headset itself. The application cannot automatically measure these optical properties or the user's eyesight.

## Jarvis voice control

Before placing the phone into the headset, physically tap **Enable Jarvis** on the launch screen and allow the speech service to use the microphone. Choose continuous listening, or **Push to talk (one command)**. On iPhone, short recognition sessions can end automatically; XR6 retries boundedly and displays the actual microphone state. It cannot override operating-system permission or background microphone limits.

In VR, open **Home > Jarvis / mic**. Mic is also available in both recovery strips. If speech recognition is denied or unavailable, **Type command** opens the existing spatial keyboard; **Commands** gives selectable command shortcuts. These do not need a microphone, AI subscription, or API key. Select English UK, US or India in Voice language. Optional spoken confirmation works with one-command or typed modes where speech synthesis is supported, not during continuous recognition.

| Command | Action |
| --- | --- |
| Hey Jarvis, open menu | Home |
| Hey Jarvis, calibrate it | Neutral comfort preset and alignment grid |
| Hey Jarvis, recenter | Reposition the view |
| Hey Jarvis, close window | Close the active item |
| Hey Jarvis, remove 3D objects | Remove all models |
| Hey Jarvis, open games | 3D games menu |
| Hey Jarvis, play Neon Drift | Start racing |
| Hey Jarvis, play Orbital Explorer | Start space flight |
| Hey Jarvis, pause game | Pause the game |
| Hey Jarvis, resume game | Resume the game |
| Hey Jarvis, exit game | Return to Games |
| Hey Jarvis, open mountain lodge | Switch scenery |
| Hey Jarvis, open northern lights | Switch scenery |
| Hey Jarvis, open cinema | Switch to Grand Cinema |
| Hey Jarvis, open YouTube | Media hub |
| Hey Jarvis, search YouTube for nature | Save a search or use paired desktop |
| Hey Jarvis, search Wikipedia for Saturn | Reader results |
| Hey Jarvis, open browser | Browser hub |
| Hey Jarvis, open local cinema | Video player |
| Hey Jarvis, pause video | Pause local video or YouTube |
| Hey Jarvis, volume up | Adjust app player volume |
| Hey Jarvis, make it bigger | Resize active panel |
| Hey Jarvis, maximize | Maximise active panel |
| Hey Jarvis, automatic graphics | Automatic graphics preset |
| Hey Jarvis, stop listening | Turn off microphone |

Continuous listening requires the wake phrase. In one-command or typed mode, enter the command without “Hey Jarvis”. This is a local command assistant using browser speech services, not a general-purpose generative AI. Some browser speech recognition providers process voice over the network. Stop listening when not needed.

## Browser and media

### Phone-only media and browsing

From Home open **Media hub** (also available via YouTube). The available paths are intentionally separated:

| Mode | Both eyes? | Computer required? |
| --- | --- | --- |
| Local MP4 / supported video | Yes | No |
| Public HTTPS direct video URL | Yes, if CORS and format permit | No |
| PeerTube link or instance video search | Yes, if public stream format and CORS permit | No |
| Official YouTube player | Phone single view only | No |
| YouTube / arbitrary browser via companion | Yes | Running computer |
| Desktop tab cast | Yes | Running computer |
| Wikipedia Reader | Yes, native spatial text | No |
| External websites / allowed embeds | Explicit phone view | No |

1. For a local file, open **Home > Local cinema > Choose file**. If the device picker rejects an air gesture, physically tap the control.
2. For a public media URL, select **Video URL** and enter a direct MP4, WebM or supported HLS stream. This is not a normal watch-page URL. The server must allow cross-origin video access for WebGL.
3. For PeerTube, select **PeerTube video** and enter a public watch link. The player uses the instance's documented API to discover a compatible public stream. Select **PeerTube search** to search a configured public instance; change instance in its results menu. Default is the project's public demo instance, which may not contain the desired content. Use a public PeerTube instance with suitable content, and only videos you have permission to watch.
4. For YouTube, select **YouTube link**, enter a URL or video ID, and explicitly choose **Watch on phone** to interact with the official embedded player. If a publisher blocks embedding, use the regular YouTube website in phone mode or the cast option. **YouTube search** can prepare a search; **Open search on phone** opens the regular browser route. A paired companion can search YouTube without leaving VR.
5. To watch a standard video in a cinema, open **Local cinema > Cinema room**. Use play/pause, seek, volume and maximise. **3D SBS** is for a genuine side-by-side stereoscopic video; switch it off for regular videos. **180° view** expects monoscopic equirectangular VR180; **360° view** expects monoscopic full equirectangular video. Home/Close exits immersive playback.
6. For phone-only information browsing, choose **Home > Browser > Wikipedia reader (VR)**, search a topic, and use Next page / Next result. The reader uses plain-text summaries from the MediaWiki API. Select Open original then Phone view for the complete external article.
7. For general websites, use **Browser > Open embed (phone view)** or **External browser (phone)**. External websites can deny iframe embedding. Full remote browser is the correct route for arbitrary websites in both eyes.

Neither GitHub Pages nor Safari grants a web page access to pixels in arbitrary cross-origin frames, so XR6 cannot convert every website or YouTube video to a stereo texture locally. The official YouTube player is deliberately not disguised as a native two-eye player. It may require a physical tap for sound and playback. No downloading, scraping or unofficial extraction of protected YouTube streams is used.

### Interactive desktop browser with optional live tab audio

From a computer:

```bash
cd companion
npm install
npm run install-browser
npm start
```

1. The companion launches a dedicated isolated Chromium browser and opens its control tab at http://127.0.0.1:8765. Keep it and the terminal running. If the control tab is not opened automatically, open that address in the dedicated Chromium instance.
2. On the phone choose **Home > Remote browser / cast > Enter code** and type the 16-character code. Approve only your own phone in the control tab.
3. Use **Browser > Full remote browser** in the headset, then enter any ordinary HTTP(S) website or a search. The companion accepts click, scroll, text, navigation and tab commands.
4. For typical pages the screenshot mode works at about 12 frames per second without sound. For YouTube or video, physically click **Live tab capture + audio** in the control tab. Select the actual dedicated content browser tab (not the control tab, entire screen or another website) and enable sharing tab audio. The companion uses the screen capture stream targeting up to 30 FPS and sends real audio if the capture provider offers it.
5. Select Sound on the phone if required. Navigation of the same tab retains interactivity. Switching or opening tabs returns to screenshot mode; repeat live capture for the new tab. Some browser/platform combinations cannot capture audio, and protected media may be black.
6. **Disconnect** and stop sharing when finished. The current pairing protocol requires a code and approval. The local companion listens only on loopback; an isolated browser profile is used. A trusted network is recommended, and connecting across restrictive networks may need additional WebRTC infrastructure.

The computer must stay running. A self-hosted browser VM is another possibility, but XR6 does not bundle a cloud browser server, expose the companion to the internet or make GitHub Pages run server code.

### View-only desktop cinema casting

Open [cast.html](https://dhruvsaini7838.github.io/vision/cast.html) on desktop Chrome or Edge; approve the phone, choose a browser tab and tick Share tab audio if available. Control playback on the computer. This mode is view-only, so use the interactive companion for in-headset clicks and text.

### Research and integration choices

- [PeerTube](https://github.com/Chocobozzz/PeerTube) and its [REST API](https://docs.joinpeertube.org/api-rest-reference/api/video.html): used via documented public instance APIs, not by copying its software.
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference): official in-phone video embeds and playback control.
- [Neko](https://github.com/m1k1o/neko): researched for remote browser streaming, virtual browser and input design. It requires a hosted Docker service. XR6 instead extends its existing WebRTC companion with tab capture.
- [Selkies](https://github.com/selkies-project/selkies): researched for low-latency remote desktop and audio architecture. It requires its own host and is not bundled.
- [Three.js](https://github.com/mrdoob/three.js): bundled shared graphics engine. Models and procedural materials in the XR6 scenery and games are original. Third-party license notices remain in vendor.

## Immersive environments and games

Choose **Home > Environments** to browse the paginated list. All scenery is built using a shared Three.js renderer with procedural textures, lighting, instanced static objects and animation. These are richer stylised 3D environments, not photorealistic scans.

| Environment | Features |
| --- | --- |
| Camera passthrough | Live rear camera and floating panels |
| Starfield | Stars and coloured nebulae |
| Grand cinema | Rows of upholstered-style seats, lit walls, cinema screen |
| Space observatory | Planet, starfield and station observation deck |
| Mountain lodge | Mountain terrain, snow, trees, furniture and wood textures |
| Underwater retreat | Coral, fish, animated marine landscape |
| Cyber city penthouse | Lit high-rises and futuristic lounge |
| Tropical paradise | Water, palms, sand and sunlit deck |
| Northern lights | Animated aurora ribbons and alpine lodge |
| Zen garden | Pond, bamboo-style greenery and gate |
| Moon base | Lunar terrain, stars and observation shelter |
| Personal 360° photo | Import your own 2:1 equirectangular image |
 
For genuine photographic surroundings, use a suitable licensed 360° panorama image. The app decodes it locally and limits oversized images to a phone-compatible texture size. Tap the file picker physically if the browser blocks a synthetic selection.

### New 3D games

Open **Home > Games** and select a game. They take over the full surrounding 3D space, instead of a floating 2D arcade canvas. Use head movement or the tracked finger to aim/steer. Move the pointer off UI controls to aim. Use an Action button, a physical tap, Space or gamepad A. In Bowling, Hoop, Rhythm and Mystery, holding a stable game-world pointer for approximately one second can also act; move deliberately to re-arm. Stay seated. Use Exit game or Home to recover the workspace.

| Game | Player objective |
| --- | --- |
| Neon Drift | Steer the cockpit and avoid rival cars in a neon tunnel |
| Orbital Explorer | Collect energy rings and avoid asteroids |
| Ocean Quest | Collect luminous pearls and avoid obstacles |
| Rhythm Arena | Aim at incoming 3D glowing targets and activate |
| Bowling Pro | Roll a 3D ball, knock down pins and score |
| Hoop Arena | Aim and shoot balls through a three-dimensional hoop |
| Air Hockey 3D | Move the paddle and compete with a simulated rival |
| Mystery Escape | Activate the four crystals in the given colour sequence |

The new games have scores, best scores stored locally, timers and game HUDs. Pause/Resume, Restart, Sound, Action and Exit controls are available. Sound may require a physical interaction to unlock the browser AudioContext. The legacy six arcade games and balloon pop remain under Classic arcade. Game motion and collisions are simplified original simulations, not console-grade physics or full room-scale tracking.

### Graphics settings

Open **Home > Graphics** or **Quick settings > Graphics**. Automatic adapts the VR render resolution based on frame rate; Performance lowers it and reduces scenery animation; Balanced caps resolution; Ultra uses the higher render budget. If your phone becomes warm or tracking slows, use Performance and take breaks. Keep comfort/matching eyes enabled until the optics are aligned; calibrated stereo mode is optional.

### Offline shell

On HTTPS, XR6 registers a local service worker that caches the application shell after a successful initial load. Local games, procedural scenery, calibration and local files can then work offline if the browser retains that cache. The hand tracking model, speech recognition, web browsing, streaming services and remote casting still depend on network availability. If the app is stale after deployment, clear site data or use a private tab for a fresh copy.

## How it works

```mermaid
flowchart TD
  A[Rear camera] --> B[Hand landmark detection]
  B --> C[Finger pose and gesture validation]
  C --> D[Target selection and dwell confirmation]
  E[Device orientation and touch] --> D
  D --> F[Spatial interface and workspace]
  G[Browser speech recognition] --> F
  H[Environment and game engines] --> F
  I[Optional desktop companion] <--> F
  F --> J[WebGL renderer]
  J --> K[Left eye]
  J --> L[Right eye]
```

### Technology stack

| Layer | Implementation |
| :--- | :--- |
| Interface | HTML, CSS and JavaScript ES modules |
| Graphics | Three.js, WebGL and Canvas |
| Hand tracking | MediaPipe Hand Landmarker |
| Gesture processing | Landmark geometry, temporal validation and target locking |
| Orientation | DeviceOrientation API |
| Voice | Web Speech API with local command parsing |
| Connectivity | PeerJS/WebRTC and an optional Node.js browser companion |
| Storage | Browser localStorage for workspace preferences |
| Hosting | GitHub Pages, static frontend |

### Repository structure

```text
vision/
├── index.html              # Mobile and headset entry point
├── app.js                  # Spatial workspace and application logic
├── headset.js              # Dual-eye rendering and hit testing
├── calibration.js          # Optical settings and comfort profile
├── gestures.js             # Hand gesture validation
├── selection.js            # Point-and-hold and placement gates
├── voice.js                # Jarvis commands and microphone handling
├── environments.js         # Procedural environments
├── arcade.js               # Legacy arcade game engine
├── immersive-games.js      # Full 3D seated games
├── media-sources.js        # Public media and Wikipedia APIs
├── sw.js                   # Offline app shell
├── workspace-tools.js      # Browser and keyboard tools
├── remote.js               # Remote browser receiver
├── cast.html               # Desktop casting page
├── sender.js               # Screen sharing sender
├── companion/              # Optional desktop browser service
├── vendor/                 # Bundled dependencies and licenses
├── tests/                  # Automated tests
├── TEST_REPORT.md          # Verification and known limitations
└── LICENSE                 # MIT license
```

## Installation and deployment

No frontend package installation or build step is required for GitHub Pages.

### Run locally

```bash
git clone https://github.com/Dhruvsaini7838/vision.git
cd vision
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) on the computer. Camera and microphone features require a secure context, so use HTTPS for access from a separate phone.

### Deploy with GitHub Pages

1. Place the application files and folders directly in the repository root.
2. Include the vendor folder, companion folder and `.nojekyll` file.
3. Commit the files to the main branch.
4. In **Settings > Pages**, choose **Deploy from a branch**, select **main** and **/(root)**.
5. Wait for GitHub Pages deployment and open the published URL.

If an older release is still displayed, refresh the page or try a private browser tab.

## Testing and limitations

```bash
npm test
npm run smoke
```

The smoke test requires a local Chrome or Chromium executable. Set `CHROME_PATH` when necessary.

XR6 retains the XR5 tests and adds scene construction, game scoring, source parsing and mocked speech/launch checks. Node tests passed in the build environment. The full browser test was updated but could not run because its executable was unavailable; live iPhone/Android tracking, WebGL rendering, network video playback and actual remote audio require device testing. See [TEST_REPORT.md](TEST_REPORT.md).

Important limitations:

- Actual tracking precision and headset optics vary by phone, lighting and camera placement.
- Physical lens focus and eye spacing must be adjusted manually.
- Continuous voice recognition, orientation locking and fullscreen support vary by browser.
- Single-camera passthrough does not provide real binocular depth or positional 6DoF tracking.
- Full browsing of arbitrary websites in VR requires a running computer companion.
- The app is a browser-based project, not a native iOS or Android application.

## License

This project is distributed under the [MIT License](LICENSE). Keep the license and copyright notices provided with the software and its bundled dependencies when redistributing it.

## Maintainer

**Dhruv Saini**

[GitHub profile](https://github.com/Dhruvsaini7838) · [Project website](https://dhruvsaini7838.github.io/vision/)

For bugs, improvement ideas or feature requests, [open an issue](https://github.com/Dhruvsaini7838/vision/issues).
