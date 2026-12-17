# SK Vision XR 5

**A phone-first spatial computing experience**

Mobile mixed-reality-style workspace with tracked hand interaction, dual-eye headset rendering, interactive spatial windows, a voice assistant, immersive environments, games and desktop browser streaming.

[**Launch SK Vision**](https://dhruvsaini7838.github.io/vision/) · [**GitHub repository**](https://github.com/Dhruvsaini7838/vision) · [**Desktop screen casting**](https://dhruvsaini7838.github.io/vision/cast.html)

| Release | Platform | Development and maintenance |
| :--- | :--- | :--- |
| XR 5 | Browser-based, iOS and Android | **Dhruv Saini** |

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
- YouTube search, desktop tab casting, local video playback and 360-degree video support.
- Procedural cinema, orbital station, alpine retreat and underwater environments.
- Six spatial arcade games plus a balloon-pop game.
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
5. Wait for the hand-tracking model to load and centre the phone inside the headset.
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

Enable Jarvis before inserting the phone into the headset, or open **Home > Controls > Jarvis / mic**. Allow microphone access and wait for the listening indicator.

| Voice command | Result |
| :--- | :--- |
| Hey Jarvis, open menu | Open the Home dashboard |
| Hey Jarvis, calibrate it | Apply the clarity preset |
| Hey Jarvis, close it | Close the active item |
| Hey Jarvis, remove 3D objects | Remove all 3D objects |
| Hey Jarvis, clear scene | Reset the workspace |
| Hey Jarvis, recenter | Reposition the view |
| Hey Jarvis, open games | Open the games menu |
| Hey Jarvis, open space station | Open the orbital environment |
| Hey Jarvis, open YouTube | Open YouTube controls |
| Hey Jarvis, search the web for virtual reality | Open remote web search |
| Hey Jarvis, stop listening | Disable speech recognition |

Jarvis uses browser speech recognition and a command parser. It does not require an AI API key or include a generative AI model. Use **One command** mode if continuous listening is unavailable. Microphone access and speech recognition depend on the browser and its speech service.

## Browser and media

### Phone-only experience

The smartphone interface, local media player, procedural environments, games, drawing tools and 3D workspace operate directly on the phone. Website embeds are available where the target website permits framing.

A static website cannot render arbitrary external web pages inside the headset or override their security restrictions. The headset browser panel instead supports an optional computer companion for interactive browsing.

### Interactive desktop browser

For desktop-powered browsing inside both headset views:

1. Install Node.js 20 or newer on the computer.
2. Clone or download the repository, then open a terminal in its companion folder.

   ```bash
   cd companion
   npm install
   npm run install-browser
   npm start
   ```

3. Keep the launched dedicated Chromium browser and terminal running.
4. On the computer, open [http://127.0.0.1:8765](http://127.0.0.1:8765) in Chrome or Edge.
5. In SK Vision, open **Remote browser / cast** and enter the displayed 16-character pairing code.
6. Approve the connection on the computer.
7. Enter a URL or YouTube search inside VR. Select links with the configured gesture and use the virtual keyboard, scrolling controls and tab controls.

The computer must remain running during the session. Interactive browsing uses an isolated browser profile and streams screenshots with remote input; it does not control an existing installed browser session or carry audio.

### Cinema and screen casting

For video playback or screen viewing with audio where the computer and browser support it:

1. Open the [desktop casting page](https://dhruvsaini7838.github.io/vision/cast.html) in Chrome or Edge on the computer.
2. Pair the phone and approve the session.
3. Select a browser tab, window or screen to share.
4. Enable tab audio if available.

Casting is view-only; the desktop user controls the shared content. DRM-protected video may not appear. The local player is available for compatible videos stored on the phone.

## Immersive environments and games

### Environments

| Environment | Experience |
| :--- | :--- |
| Camera passthrough | The real camera view with floating workspace panels. |
| Starfield | A surrounding procedural space background. |
| Midnight Cinema | A virtual auditorium with rows of seats. |
| Orbital Station | Space station structures, lighting and planetary scenery. |
| Alpine Retreat | Mountains, trees and a peaceful deck. |
| Ocean Sanctuary | Underwater landscapes and animated fish. |

Open **Home > Environments** to switch between them.

### Arcade

| Game | Objective |
| :--- | :--- |
| Hoop Challenge | Aim and score as many baskets as possible. |
| Orbital Explorer | Target moving beacons. |
| Virtual Racing | Steer to avoid traffic and survive. |
| Bowling | Aim down the lane and knock down pins. |
| Drums | Play sound pads and match the highlighted beats. |
| Air Hockey | Steer your paddle and compete against the computer. |
| Balloon Pop | Aim at balloons and pop them. |

Open **Home > Games**. These experiences are spatial arcade panels rendered in both eyes, rather than room-scale VR titles. Use Restart, Pause/Resume, Action or Exit game as available. Mobile browser audio may require a physical interaction.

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
├── arcade.js               # Arcade game engine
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

XR5 has automated coverage for fresh-frame point-and-hold, anti-repeat locking, drag and drop, resize, maximise/restore, minimise/restore, cancellation, legacy double-click and double pinch, visual rendering, object recovery, in-headset URL entry, game launch and simulated voice commands. The browser tests inject synthetic hand landmarks and recognition events. See [TEST_REPORT.md](TEST_REPORT.md) for the detailed test record.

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
