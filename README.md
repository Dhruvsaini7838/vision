# SK Vision XR 6.4 | Phone browsing and two-hand racing

**A phone-first spatial entertainment and mixed reality experience**

Mobile mixed-reality-style workspace with tracked hand interaction, dual-eye headset rendering, interactive spatial windows, a voice assistant, immersive environments, games and desktop browser streaming.

[**Launch SK Vision**](https://dhruvsaini7838.github.io/vision/) · [**GitHub repository**](https://github.com/Dhruvsaini7838/vision) · [**Desktop screen casting**](https://dhruvsaini7838.github.io/vision/cast.html)

| Release | Platform | Development and maintenance |
| :--- | :--- | :--- |
| XR 6.4 | Browser-based, iOS and Android | **Dhruv Saini** |

## Start here

1. Upload everything inside the extracted folder. Keep **scenes**, **vendor**, **tests** and **companion** intact. Open the site in landscape and confirm **XR 6.4** on the start screen.
2. Pick **Point and hold** and start with the camera. Allow camera and motion access. Keep one index finger visible to the rear camera. Hold the pointer over a tile until the ring fills. Move away between selections. **Head gaze** is available without a camera.
3. To move a window, hold **Move**, shift your finger, then keep still for about 0.8 seconds. You can also press and drag the title directly on either half of the display. Release to place it.
4. Open **Home → Environments**. Try **Alpine meadow**, **Shudu Lake** or **Northern lights**. Use **Next** for more choices. Each photo loads when selected. Try **Graphics → Balanced** on a warm or slow phone.
5. Open **Home → Games** and choose **Hoop Arena**. Point at the rim until the target turns green, then keep still for the shot. Move your finger away before aiming again. **Centre** aligns the game to your current view. **Exit** returns to Games. The bottom recovery buttons require screen contact.
6. For YouTube title results, follow the setup below. **Browser** and **YouTube** are separate Home tiles. Both tiles are on the first page. **Controls** is on the next page.

## Browser and YouTube without a laptop

Choose the behaviour on the start screen. Safari stores your preference on this device. Both modes use the phone and an internet connection.

| Launch choice | Browser | YouTube |
| --- | --- | --- |
| Stay in VR when supported (default) | Type an HTTPS address or domain and choose **Search / Go** for an embedded preview. A site name gives a list of links. | Type a title and choose **Search**. Select a numbered result. Select **Results** to go back or **Next** for the next loaded item. |
| Open original site on phone | Enter a domain for direct navigation. A name or phrase opens Brave Search. | Enter a title to open the official YouTube results or a watch URL to open that video. No API key required. |

The second mode opens the actual site in the current tab and leaves split-screen VR. It may hand off to an installed app. Use the phone's Back control or return to Safari to reopen Vision. You may need to re-enter the headset. **Original ↗** on the VR keyboard or player lets you do this once without changing the preference. **VR view** on the original-mode keyboard works in the other direction.

### Stay in VR

1. Open **Home → YouTube** or **Home → Browser**. Point at letters and hold. For two identical letters, move off the key and return. Use **To web** or **To YouTube** to switch without retyping. **Edit** keeps the current search. **New** starts fresh.
2. For full YouTube title search, open [Search setup](https://dhruvsaini7838.github.io/vision/setup.html) once after deployment. Create a dedicated Google Cloud key for YouTube Data API v3, restrict it to that API and the website `https://dhruvsaini7838.github.io/*`, then use **Check and save** in the same Safari browser. Keep the key out of the repository. Without it, only matching video links from the public web index are shown. This can return no videos.
3. Pick a numbered result. With Jarvis enabled, try “Hey Jarvis, search YouTube for mountain biking”, then “Hey Jarvis, open result two”. “Hey Jarvis, play mountain biking on YouTube” requests the first embeddable match when the official API is configured. Safari may still need a physical tap for playback.
4. **Save** remembers a site or video. Choose **Saved** on either keyboard to reopen it. Choose **Unsave** to remove it. Up to 60 entries are kept on this browser. Site URLs containing queries or fragments are excluded to reduce accidental storage of private tokens. Only save public links. A saved site refers to the initial address opened, since the app cannot read navigation inside another website.
5. Some sites block previews, login or playback. For an empty frame choose **Original**. Use **Single** for direct touchscreen interaction on an embedded site. Hand and gaze input control the Vision interface only. Some players do not appear in both eyes. Browser restrictions still apply.

## Two-hand driving and eye level

Sit still, face straight ahead and put the phone in landscape. Select **Point and hold**, grant camera and motion access and keep the rear camera clear. The first hand model download requires internet access.

1. Choose **Home → Games → Neon Drift**, the full 3D racing game. The separate Classic arcade racing game uses the earlier controls.
2. Raise both hands in front of the rear camera as if gripping a wheel at 9 and 3. Keep the palms separated and level for about 0.35 seconds. The grip strips turn green when locked. Fingertips can curl slightly as long as both hands stay visible.
3. Raise the left hand and lower the right to steer right. Reverse to steer left. Return level to drive straight. Sliding both hands sideways together should keep your direction. The wheel estimates palm angle and has no physical force feedback.
4. Losing a hand for more than about 0.36 seconds pauses a locked race. Show one index finger and select **Resume**. Put both hands level again to lock. You can also drag on the touchscreen or use a supported controller. **Centre** resets the view and grip without restarting the race.
5. Games and world selections reset the vertical angle and face your current direction. If you selected a tile while looking down, face forward and select **Centre** once. Try **Balanced** graphics if tracking is slow. Avoid walking or driving while wearing the headset.

### Privacy and limits

Your restricted key is saved to local storage on this device. Any script running on the same origin could read it. Use **Forget key** on the setup page to remove the local copy. You can revoke it in Google Cloud. Search terms go to the chosen provider. Results are held in memory until exit or a new search. Opening a result contacts its website. SK Vision does not store a database of visited pages from the search panel. Review [YouTube terms](https://www.youtube.com/t/terms), [Google privacy](https://policies.google.com/privacy), [YouTube search documentation](https://developers.google.com/youtube/data/reference/rest/v3/search/list) and [Mwmbl's search service](https://developer.mwmbl.org/).

### Standalone phone player

Open [Phone Cinema](https://dhruvsaini7838.github.io/vision/cinema.html) for touch-only playback without WebGL or camera. Enter a title and tap **YouTube search**, or enter a site and tap **Web / Go**. Choose a result and tap **Both eyes**. Local video and direct links still work. The percentage button changes size. **Single → Open original** leaves SK Vision explicitly if a site blocks the preview. For an inline video already playing on another site, see the optional [Safari guide](safari.html).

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
- Eight bundled photographic panoramas, three animated 3D worlds, passthrough, starfield and a personal 2:1 panorama option.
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

Change the input method from **Home > Next > Controls**.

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
3. Once the window is in the desired location, hold the finger still for about 0.8 seconds. A progress ring completes and the window is placed.
4. The window stays at the chosen location. Move the pointer away before the next selection.

The dock offers **Place here** and **Cancel move**. On the touchscreen, drag the title in either eye or tap a destination during Move mode. A distinct displacement is required. To cancel, point and hold at **Cancel move** in the spatial dock; losing hand tracking for an extended moment also cancels and returns the window to its original location. Head-gaze mode supports the same Move-and-hold workflow using head movement.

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

The first launch applies the comfort profile, matching images in both eyes, neutral offsets, larger UI surfaces and a 58-degree vertical field of view.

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
| Hey Jarvis, open result two | Open the second visible result |
| Hey Jarvis, next results | Show the next results page |
| Hey Jarvis, back to results | Leave the player and keep the current list |
| Hey Jarvis, new search | Start a fresh search |
| Hey Jarvis, open phone cinema | Open the phone player inside the workspace |
| Hey Jarvis, both eyes | Split the current Phone Cinema view |
| Hey Jarvis, single view | Return to one full view |
| Hey Jarvis, skip forward | Advance ten seconds in a controllable video |
| Hey Jarvis, open YouTube | YouTube search keyboard |
| Hey Jarvis, search YouTube for nature | Show matching videos inside the headset |
| Hey Jarvis, search Wikipedia for Saturn | Reader results |
| Hey Jarvis, open browser | Website or search keyboard |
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

Use **Home → Media hub → Phone Cinema** or **Home → Browser tools → Phone Cinema** in the main app. For the spatial keyboard, use **YouTube link**, **Direct stream** or **Website or search**. During cinema playback the workspace pauses rendering and ignores background selections. **Exit** takes you back to Home in the same mode. Standalone cinema only supports touch and keyboard. The main workspace adds Jarvis and point-and-hold for cinema toolbar buttons with active camera tracking. Select the percentage to change screen size. A physical tap can still be necessary for first playback, sound, file selection, text entry and web navigation.

| Source | Phone path | What to expect |
| --- | --- | --- |
| Local video | Choose video | One decoder draws matching views. Use a phone-compatible format such as H.264 MP4. |
| Direct HTTPS video | Web / Go or Direct stream | Regular HTML video playback. Live streams and seeking depend on the browser, format and server. |
| YouTube | Search by title or use a watch link | One official inline player with optional two-eye display. No duplicate audio. Owners can block embedding. |
| Website | Web / Go | Sandboxed preview. Use Single to navigate. In split mode only the left page is interactive. Forms, logins and some scripts may fail. Use the original site for sensitive activity. |
| Search | Type a title or site name and select Search / Go | Select a result inside VR. Results returns to your list. |
| Article | Browser tools → Wikipedia reader (VR) | Search and page through text in the headset. |
| Video already in Safari | Playing in Safari? | Optional shortcut for an accessible HTML video in the current page. Excludes YouTube, other frames and protected players. |
| Public PeerTube | Media hub → PeerTube search | Browse public results from the selected instance. Availability depends on the instance and stream permissions. |
| Spatial video | Local cinema | Cinema room, true SBS files, 180° and 360° sources. Online WebGL video needs CORS. Use Phone player for an ordinary direct URL if WebGL access fails. |

Sites can refuse to appear in an iframe. The split preview for web pages and YouTube uses an SVG filter to display the existing frame twice. It does not read third-party pixels or create a second browsing session. Hardware video overlays, cross-origin rendering, platform policies and protected playback can produce a missing or black image. A successful Eye check only proves that ordinary page graphics work. Errors 101 or 150 mean the owner disabled embedding. For 153, check the HTTPS deployment and referrer settings. Try **Open original**. This build cannot mirror arbitrary apps or other tabs.

Online content still needs a network connection. No computer is involved in the phone paths above. The following desktop features remain optional.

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
3. Use **Browser tools > Desktop browser** in the headset, then enter any ordinary HTTP(S) website or a search. The companion accepts click, scroll, text, navigation and tab commands.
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

Open **Home → Environments** and use **Next** to see every page. The scenery uses a shared WebGL renderer. Photos surround a fixed viewpoint and support looking around. They do not offer positional movement. The first load needs access to the image on GitHub Pages. The service worker can cache a photo after it loads. Where available, simple geometry appears during loading. The performance and balanced presets use 2048 × 1024 panorama textures. Auto and Ultra use up to 4096 × 2048. Only one stock panorama is active at once.

| Option | What you see |
| --- | --- |
| Camera passthrough and Starfield | Your surroundings or stars and nebulae |
| Alpine meadow, Salt Rock Beach, Garden pond | Panoramic landscapes |
| Shudu Lake, Table Mountain | Lakeshore and sunset views |
| Grand cinema, Shanghai skyline | Cinema auditorium and waterfront city lights |
| Northern lights | A night photograph with animated aurora |
| Space observatory and Moon base | A textured Earth with an atmospheric rim |
| Underwater retreat | Animated water, drifting particles and fish |
| Personal 360° photo | Import a 2:1 equirectangular image with a physical tap |

[Photo and map sources](scenes/CREDITS.md)

### 3D games

Open **Home → Games** while seated. Keep your hand away from the top controls during play. In Point and hold, aim steadily at the target for approximately 0.6 seconds or 0.5 seconds in Rhythm. Move away to re-arm. Head gaze uses the centre reticle. To play by touch, drag within either eye to steer, then lift to shoot or bowl. You can also aim with arrow keys or a supported gamepad stick. Space or A triggers an action. P toggles pause.

Assist starts enabled. It helps centre shots and lanes, slows incoming obstacles and makes paddle returns more forgiving. Toggle **Assist on** to increase difficulty. Steering games use continuous movement. **Centre** realigns the arena without resetting your score. Use **Exit** to return to Games.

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

The new games have scores, best scores stored locally, timers and game HUDs. Pause/Resume, Restart, Assist and Exit are available. Aim games also have an Action button. Sound may require a physical interaction to unlock the browser AudioContext. The six classic arcade games and balloon pop remain available. Game motion and collisions use simplified simulations for seated play.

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
├── browse.js               # Original site navigation and saved items
├── wheel.js                # Two-palm steering and tracking loss
├── search.js               # Public web and YouTube API results
├── search-ui.js            # Dual-eye result cards and navigation
├── setup.html, setup.js    # Restricted key setup on the device
├── cinema.html             # Standalone camera-free player
├── phone-cinema.js         # Shared media routes, controls and dual view
├── cinema.css              # Responsive player and eye layout
├── safari.html             # iPhone shortcut setup
├── browser-video.js        # Self-contained inline video helper
├── voice.js                # Jarvis commands and microphone handling
├── environments.js         # World selection and geometry
├── scenery.js              # Panorama loading and atmospheric effects
├── scenes/                 # Local JPEG images and source credits
├── game-art.js             # Playing surfaces and aiming guides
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

For GitHub Pages, extract the archive and upload its **contents** at the current site root. Keep index.html, cinema.html, cinema.css, phone-cinema.js, safari.html, browser-video.js and sw.js at the same level. Preserve scenes, vendor, companion, tests and the license files. Include wheel.js, browse.js, scenery.js, game-art.js, search.js, search-ui.js, setup.js and setup.html. Upload the whole release together to keep module versions consistent. If you have independent edits on GitHub, compare them on a branch first. After Pages deploys, reload and check for XR 6.4. A working Phone Cinema link is available even if the WebGL renderer fails.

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

The XR 6.4 test suite covers the earlier interaction and scene tests plus phone media routing and layout. See [TEST_REPORT.md](TEST_REPORT.md) for local browser checks and device limits.

Important limitations:

- Actual tracking precision and headset optics vary by phone, lighting and camera placement.
- Physical lens focus and eye spacing must be adjusted manually.
- Continuous voice recognition, orientation locking and fullscreen support vary by browser.
- Single-camera passthrough does not provide real binocular depth or positional 6DoF tracking.
- The optional remote browser needs a running computer. Some sites still block playback or capture.
- The app is a browser-based project, not a native iOS or Android application.

## License

This project is distributed under the [MIT License](LICENSE). Keep the license and copyright notices provided with the software and its bundled dependencies when redistributing it.

## Maintainer

**Dhruv Saini**

[GitHub profile](https://github.com/Dhruvsaini7838) · [Project website](https://dhruvsaini7838.github.io/vision/)

For bugs, improvement ideas or feature requests, [open an issue](https://github.com/Dhruvsaini7838/vision/issues).
