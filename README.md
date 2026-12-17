# SK Vision XR 4.1: Air Double-Click & Comfort
An upgraded phone-first spatial workspace based on Dhruv Saini's SK Vision fork (source commit 8d9da6d). The upstream project is MIT-licensed; the original license and copyright are preserved. This is a new experimental upgrade, not a native Vision Pro, Meta Quest or Wolvic port.

## 1. Upload the complete project
1. Extract the ZIP. Open the folder containing index.html.
2. In GitHub, open your existing vision repository. Back up its current main branch first.
3. Replace the existing source files with **all** files and folders from this package. Keep vendor/, companion/, tests/, .nojekyll and LICENSE. Do not upload the ZIP itself and do not put everything inside an extra directory.
4. Commit to main. In Settings > Pages, use Deploy from a branch, main, /(root), as before.
5. Wait for the deployment, then open https://dhruvsaini7838.github.io/vision/ on the phone. Refresh or clear the website's cached data if the old version is still visible.

The root site is static and has no build step. Three.js and PeerJS are bundled locally. MediaPipe's hand model and runtime still load from external CDNs. Internet access is needed for online services, speech recognition and initial tracking assets.

## 2. First launch on your phone
- Use Safari on iPhone or Chrome on Android. Unlock screen rotation and hold the phone horizontally before starting.
- Choose **Air double-click (tracked index finger)**, the new default, if you want to point and select without touching the display. Allow the rear camera and wait for hand tracking to load. **Double pinch**, **Screen double-tap**, and **Head gaze** are alternatives. Camera-free startup falls back to screen double-tap if a hand mode was selected.
- Select VR Headset Mode, grant motion permissions, and allow the rear camera if needed. VR without camera is also available.
- The first XR4 launch loads safe neutral optics, larger controls, matching views in both eyes and a fresh workspace. XR3 calibration and layout are not reused because they may be the cause of double vision. Existing XR3 data is left untouched. Later launches restore your XR4 preferences and recenter the motion reference.
- If you want Jarvis, enable it with a real physical tap before inserting the phone. Use One command if continuous voice recognition stops. Speech service availability and permissions depend on the browser.
- Centre the phone in the headset with the rear camera uncovered if being used. Adjust the headset's physical focus and lens spacing if available. The browser does not measure your eyes, lens profile or physical focus, so it cannot automatically determine those values.
- Use seated in a clear space. Do not walk, drive, or rely on camera passthrough to avoid obstacles. Stop if uncomfortable or if you see two separate images.
- iPhone Safari may keep browser chrome; landscape lock/fullscreen may not be supported by every device. Use landscape manually when necessary.

## 3. Selection and recovery in the headset
The new Home dashboard opens automatically. It uses larger two-column tiles, high contrast and persistent rescue actions.
- **Air double-click:** point your extended index finger at a button while keeping the other fingers relaxed. Bend the index finger down like clicking a mouse, straighten it, then repeat on the same tile within about 1.8 seconds. No pinch or screen contact is needed. The pointer locks while the index bends. The first click highlights amber; the second activates. Use a small but distinct bend, not just a straight finger moved up and down. The camera must see your hand.
- **Double pinch:** aim with the index finger, touch thumb and index, release, then repeat on the same tile. The first arms; the second selects.
- **Screen double-tap:** aim at the same tile, then tap it twice within 1.2 seconds. First tap highlights amber. The second confirms. Tap the same tile in either eye. A tap in an empty area can confirm the centre reticle. A headset clicker must send a real touch/click to the web page.
- **Head gaze:** select this before wearing the headset if you cannot touch the screen. Aim using head movement and hold the reticle on a button. It activates after the dwell interval; move your head away before repeating. A head-movement lock prevents the newly opened menu from automatically activating another tile. This mode intentionally enables auto selection.
- **Bluetooth input:** where the browser exposes a controller, A confirms the reticle and B returns Home. Enter/Space on a connected keyboard confirms the reticle; M or Escape returns Home. These are deliberate single confirmations. Bluetooth controllers may not be detected on all browsers.
- **Classic pinch:** optional old single-pinch selection and drawing/dragging gestures. In Air double-click and Double pinch modes, legacy palm/fist/swipe and automatic dwell actions are bypassed so bending the finger cannot accidentally close the menu. Games use deliberate double-click hand actions and direct single touchscreen taps.
- **Troubleshooting:** a detected hand should appear as a skeleton and moving cursor; keep the hand visible to the rear camera. The dock indicates tracking readiness and the first click. Use a distinct bend-and-release twice, in good lighting, without moving your whole hand. If the camera loses the hand, the pending click is cancelled. Use Screen double-tap or Head gaze if the model cannot load.
- **Recovery strip:** Home opens the dashboard, Close closes the current menu, selected object, window or game as appropriate, Clear removes all current workspace objects, windows and drawings, Centre recentres and finds Home, Auto resets optics and opens Alignment, Mic toggles speech. The duplicated physical buttons work with one actual touch and do not depend on tracking or 3D hit testing.
- Remove 3D items through Home > 3D objects > Remove last / selected or Remove ALL objects. After adding a 3D object, Close removes it. Clear is the emergency workspace reset, including drawings (not local media files).

## 4. Calibration and Jarvis
- Automatic startup optics: new XR4 settings default to identical-eye comfort rendering, 58 degree field of view, neutral offsets and distortion, larger UI and sharper render target. Matching eyes reduces software stereo disparity, but sacrifices binocular depth. Advanced calibration lets you enable true stereo.
- If the view remains doubled, use Home > Calibrate > Auto clarity. This reapplies neutral settings and opens Alignment with a grid; Close hides the grid.
- In Alignment, adjust Display eye separation, Vertical alignment, Left/Right horizontal position, Screen scale and Radial correction in small steps, using Next to see more. Keep the crosshairs within each lens. Settings are retained on this browser. Reset optics restores the defaults.
- Advanced calibration contains more settings such as virtual IPD, camera crop and tracking settings. Physical focus or lens positioning may still require adjusting the actual headset.
- Jarvis: tap Mic in the recovery strip, or Home > Controls > Jarvis / mic > Start mic or One command. Wait for Listening. Say "Hey Jarvis, calibrate it", "Jarvis, close it", "Hey Jarvis, clear scene", "Hey Jarvis, open menu", "Hey Jarvis, open games" or "Hey Jarvis, recenter". In one-command mode the wake phrase is optional. Recognized speech and executed commands are shown in the status. If recognition stops, try One command and check browser microphone and speech service permission. A physical tap may be necessary. Manual controls always remain available.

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
6. Select Address or YouTube inside VR; type the link or search and press Go. Air double-click the focused webpage location (or double-tap the screen); classic pinch mode can also click. Focus a form field, use Type into page and submit text; use Enter/Tab/Backspace and scroll controls. All controls provides navigation, reload, tabs and disconnect. These commands operate the real browser rather than navigating your phone away.
7. Disconnect to stop access; Ctrl+C in Terminal shuts down the isolated Chromium. No AI API key, browser account or companion cloud server is required. The default PeerJS signaling service and public STUN are used; restrictive networks/NAT may prevent a connection. For best results use the same trusted Wi-Fi with both devices online. Screenshot streaming is about 10-12 FPS and **does not carry audio**.

The isolated desktop browser has a temporary profile by design. It is not the user's installed Chrome or Brave session. Third-party websites may require logins, block automated browsers, use DRM or demand additional permissions. Downloads are disabled. Avoid sensitive logins while screen sharing. Pair only with your device. No credentials are stored by the app; the content of the remote screen and input are transmitted to the approved receiver over WebRTC.

### YouTube, cinema and other video with audio
For smoother media playback with audio, open https://dhruvsaini7838.github.io/vision/cast.html on desktop Chrome/Edge. Pair using the new code and approve your device. Choose the screen/tab to share, select the browser tab playing YouTube and enable Share tab audio where offered. The player appears in both lenses. This is view-only, so use the desktop browser to choose/play videos. Click Sound on the phone once if needed; mobile autoplay restrictions can require a physical tap. DRM-protected video may appear black. Desktop screen capture audio support varies by operating system/browser.

### Phone only
The original smartphone mode, browser iframe, YouTube embed and local video player remain available. Only sites allowing embedding will show inside the original iframe. For arbitrary phone browsing, explicitly choose external browser or the phone view; it is not stereoscopic and leaves the headset viewport. On entering Browser or YouTube from headset mode the new address keyboard stays inside VR rather than opening a native URL prompt. A computer is required for fully interactive websites in the two-eye workspace. There is no native Android/iOS APK included.

## 6. Environments and games
Home > Environments:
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
