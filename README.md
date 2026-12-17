# SK Vision XR 3
An upgraded phone-first spatial workspace based on Dhruv Saini's SK Vision fork (source commit 8d9da6d). The upstream project is MIT-licensed; the original license and copyright are preserved. This is a new experimental upgrade, not a native Vision Pro, Meta Quest or Wolvic port.

## 1. Upload the complete project
1. Extract the ZIP. Open the folder containing index.html.
2. In GitHub, open your existing vision repository. Back up its current main branch first.
3. Replace the existing source files with **all** files and folders from this package. Keep vendor/, companion/, tests/, .nojekyll and LICENSE. Do not upload the ZIP itself and do not put everything inside an extra directory.
4. Commit to main. In Settings > Pages, use Deploy from a branch, main, /(root), as before.
5. Wait for the deployment, then open https://dhruvsaini7838.github.io/vision/ on the phone. Refresh or clear the website's cached data if the old version is still visible.

The root site is static and has no build step. Three.js and PeerJS are bundled locally. MediaPipe's hand model and runtime still load from external CDNs. Internet access is needed for online services, speech recognition and initial tracking assets.

## 2. First use on iPhone or Android
- Use Safari on iPhone or Chrome on Android. Enable auto-rotate, turn the phone horizontally, and start VR Headset Mode. Permit motion and rear camera access if you want hand tracking and camera passthrough. Use VR without camera if permissions fail or you only want immersive worlds.
- If you want Jarvis, enable it **before** placing the phone in the headset. The browser requires a physical tap to request microphone permission.
- Place the phone centrally in the headset with the rear camera unobstructed. Use physical lens spacing and focus adjustments if your headset has them.
- Use seated, in a clear space. A single phone camera does not provide binocular depth or reliable low-latency obstacle awareness. Do not walk, drive, or rely on camera passthrough as a safety system. Stop if uncomfortable.
- Your phone's browser controls fullscreen and orientation permissions. iPhone may retain browser chrome; not every mobile device supports landscape locking. This does not prevent the app from rendering two eye views.

## 3. Calibration while wearing the headset
The original per-eye calibration is preserved and expanded. Use Full menu > Calibration (or Quick settings > Calibration). Choose Clarity preset first, then enable the grid and use the +/- buttons to tune:
1. Display eye separation: move the two displayed views until each is centered independently.
2. Left/right horizontal adjustment: refine each eye independently.
3. Vertical alignment: keep the crosshairs level inside both lenses.
4. Screen scale and radial correction: tune edges and text, only a small step at a time.
5. Virtual IPD: changes stereo scene depth; it is not a substitute for physically moving the lenses.
6. FOV, UI scale, window distance and keyboard distance: improve readability. Comfort panels (stereo panels 0) are duplicated to both eyes without exaggerated panel disparity; the 3D environment remains stereo.
Use Previous/Next to access settings, Done to leave. Values are saved in localStorage on this browser. Reset defaults if adjustment becomes confusing. No repeated phone removal is needed if tracking, headset gaze or a Bluetooth controller works. If physical lens alignment or permission changes are needed, remove the phone.

## 4. Controls
Point at a button, close thumb and index, then release while aiming at that same button. A valid release is required. The tracker needs fresh open frames before arming, fresh closed frames before a pinch and fresh open frames for release. A lost hand cancels pending clicks. Combined mode does not automatically activate targets by dwell unless explicitly enabled. If you prefer automatic gaze clicking, choose Controls > head (cycle through combined/hands/head), or explicitly enable Combined auto gaze in advanced calibration. Head-only mode defaults to gaze selection. Hand dwell is separately opt-in.
- Open palm held still: Apps. Two fingers swiping: window switching. Pinch-hold the panel's Drag strip: move the panel. Two hands pinching: resize.
- Touch either eye: same surface controls. Double-tap empty area: launcher.
- Bluetooth gamepad where exposed by browser Gamepad API: A selects centered UI, B opens Apps. In games, left stick aims and A acts. Space key can also act in games.
- Press M on a connected keyboard for Apps, Escape to explicitly exit VR.
- Jarvis: continuous mode retries short sessions with backoff, or use one-command push to talk. Commands include open menu, open environments, open games, open cinema, open space station, open mountain retreat, open underwater, open YouTube, search YouTube for..., search the web for..., calibrate it, recenter and stop listening. Browser speech recognition may be unsupported, depend on an online service, or require another physical tap.

## 5. Real browsing in both lenses
Static web pages cannot embed or render every other site, and cross-origin iframes cannot be read as WebGL video textures. Do not use reverse proxies to bypass these controls. The included companion uses a real, dedicated Chromium window on your own computer. It streams live images to the phone while the phone sends navigation, clicks and keyboard input.

### Interactive desktop browser
On Windows, Mac or Linux with Node.js 20+ and npm:
1. Extract the project on the computer. Open Terminal or PowerShell in the companion folder.
2. Run:
   ```sh
   npm install
   npm run install-browser
   npm start
   ```
3. A dedicated Chromium window opens. Open http://127.0.0.1:8765 in your regular desktop Chrome/Edge. Keep the terminal, relay page and Chromium open. The relay listens on loopback only.
4. On the phone, enter VR, open Remote browser / cast, choose Enter code, type the 16-character code displayed on your computer using the headset keyboard, then Go.
5. Approve your own phone on the desktop. Wait until the live view appears. A URL entered before pairing is queued and opened after approval.
6. Select Address or YouTube inside VR; type the link or search and press Go. Tap or release a pinch on a webpage to click. Focus a form field, use Type into page and submit text; use Enter/Tab/Backspace and scroll controls. All controls provides navigation, reload, tabs and disconnect. These commands operate the real browser rather than navigating your phone away.
7. Disconnect to stop access; Ctrl+C in Terminal shuts down the isolated Chromium. No AI API key, browser account or companion cloud server is required. The default PeerJS signaling service and public STUN are used; restrictive networks/NAT may prevent a connection. For best results use the same trusted Wi-Fi with both devices online. Screenshot streaming is about 10-12 FPS and **does not carry audio**.

The isolated desktop browser has a temporary profile by design. It is not the user's installed Chrome or Brave session. Third-party websites may require logins, block automated browsers, use DRM or demand additional permissions. Downloads are disabled. Avoid sensitive logins while screen sharing. Pair only with your device. No credentials are stored by the app; the content of the remote screen and input are transmitted to the approved receiver over WebRTC.

### YouTube, cinema and other video with audio
For smoother media playback with audio, open https://dhruvsaini7838.github.io/vision/cast.html on desktop Chrome/Edge. Pair using the new code and approve your device. Choose the screen/tab to share, select the browser tab playing YouTube and enable Share tab audio where offered. The player appears in both lenses. This is view-only, so use the desktop browser to choose/play videos. Click Sound on the phone once if needed; mobile autoplay restrictions can require a physical tap. DRM-protected video may appear black. Desktop screen capture audio support varies by operating system/browser.

### Phone only
The original smartphone mode, browser iframe, YouTube embed and local video player remain available. Only sites allowing embedding will show inside the original iframe. For arbitrary phone browsing, explicitly choose external browser or the phone view; it is not stereoscopic and leaves the headset viewport. On entering Browser or YouTube from headset mode the new address keyboard stays inside VR rather than opening a native URL prompt. A computer is required for fully interactive websites in the two-eye workspace. There is no native Android/iOS APK included.

## 6. Environments and games
Apps > Environments or Full menu > Environments:
- Camera passthrough and original starfield
- Midnight cinema: 3D auditorium with rows of seating
- Orbital station: 3D structural frames, lights, stars and planet
- Alpine retreat: procedural mountains, trees and deck
- Ocean sanctuary: underwater rocks and animated fish

Apps > Games:
- Hoop challenge: aim at ring and shoot, 60 seconds
- Orbital explorer: target moving beacons, 60 seconds
- Virtual racing: move horizontally to avoid traffic, three lives
- Bowling: aim along the lane, knock down pins and clear ten for a bonus
- Drums: four sound pads, matching the highlighted beat scores bonus points
- Air hockey: steer paddle and strike against AI, first to seven
- Original balloon pop remains available

These are original seated spatial **arcade panels** rendered in both lenses, not full room-scale 6DoF games. Use the same controls and Restart, Pause/Resume, Action, Enable sound, or Exit game. Sound on mobile requires a physical interaction or browser-supported audio unlock. Scores and best scores are local to the phone. All assets are procedural and original.

## 7. Original features and limitations
Original drawing, movable windows, 3D objects, saved positions, stock/weather/clock panels, local video and 360-degree video remain. Online embeds may be blocked by their providers. In VR, remote browsing is preferred, with explicit phone view retained. The project does not incorporate proprietary HyperMagic or HyperXR code or Wolvic's native browser engine; their concepts inform the navigation, dual-eye controls and immersive spaces. The phone has orientation tracking, not hardware-grade positional tracking, eye tracking, true stereoscopic camera passthrough or spatial anchors. A modern dedicated VR headset is substantially more capable.

## 8. Tests
Run `npm test` from the root for gesture, URL and voice parsing unit tests. The optional `npm run smoke` uses a locally installed Chromium/Chrome (set CHROME_PATH if needed) and a test-only loopback server that injects an inspection hook. The production site does not contain that hook. See TEST_REPORT.md for the tests actually run. Real phones, optical calibration, external speech recognition, live network casting, native browser availability and sustained thermal performance still need device testing.

## Credits
Original SK Vision: https://github.com/Sudhakaran7/SK-Vision
Source fork: https://github.com/Dhruvsaini7838/vision
Three.js and PeerJS: see the bundled license files under vendor/.
