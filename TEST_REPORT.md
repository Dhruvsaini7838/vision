# SK Vision XR 5 verification

Baseline: previous SK-Vision-XR4.1-Air-Double-Click.zip, based on Dhruvsaini7838/vision at commit 8d9da6d. Upstream MIT license and attribution are retained.

## Verified in this update
- Fresh-frame point-and-hold units verify dwell interval, stable target, movement reset, post-selection lock, target replacement lock, tracking gaps, and no duplicate frame advancement.
- Placement unit tests verify no drop at the starting position and completion only after distinct movement and a stable hold.
- VR browser smoke test uses synthetic tracked hand landmarks through the actual hand handler. It verifies the visible progress ring and selection of the first target, no repeated click on a new menu beneath a stationary pointer, Move activation, no drop at the origin, movement and stable drop, Smaller/Larger changes to rendered window width, Maximise/Restore, Minimise/Restore via Windows, cancellation by pointing at Cancel move, and rollback on sustained tracking loss.
- Default startup selection is Point and hold. Camera-free launch falls back to head-gaze mode; legacy selection modes remain optional.
- This verifies the behaviour of application code using synthetic samples, not actual iPhone tracking quality or physical headset performance.

- Unit tests cover 3D index straightness, air-click arming and release, two clicks on the same target, stale landmark rejection, long held curls, loss of hand tracking and expired pairs.
- Browser smoke tests feed synthetic MediaPipe-style hand landmarks through the actual VR hand handler. A stationary pointing finger does nothing. The first index bend-and-release only arms; the second activates the target. Double pinch activates too. Hand loss cancels the first click.
- Live real hand detection, index flex thresholds, speed and accuracy were not verified on a physical phone. Air double-click requires a functioning rear camera and loaded hand-tracking model.
- JavaScript syntax checks for the root, companion and test modules.
- Unit tests: double-tap arming, identical target requirement, timeout, one-shot activation; pinch gating, tracking-loss cancellation; destination validation; Jarvis calibration, close and clear command parsing.
- Browser smoke tests with Chrome for Testing 131 headless, served at a GitHub Pages-style subpath. Test-only frame scheduling is deterministic, microphone recognition is mocked, fullscreen is disabled for headless tests, and external sites are blocked. Real browser pointer events are used for menu activation. This checks interaction logic, not physical mobile performance.
- Headset startup without camera, saved calibration, initial comfort mode and default non-automatic selection. Aiming at a tile for over a second does not activate it in double-tap mode; explicit dwell mode does.
- First tap arms a tile, second tap selects; deliberate right-eye double-tap opens the headset keyboard without an external URL prompt.
- Physical recovery buttons for closing/removing 3D objects, clearing the workspace and applying neutral optical settings, plus mocked Jarvis calibration command.
- All four immersive environments produced matching, nonempty left and right eye pixel samples using the default comfort renderer.
- All six arcade games load; hoop and drums scoring, actual screen-coordinate tap in Drums, and explicit headset exit.
- Destination queued before mocked pairing, navigation and scroll messages sent to the mock browser connection.
- Startup using a synthetic rear camera stream. No uncaught application exceptions detected in the interaction test.

## Limitations and device checks still required
- The app cannot measure the headset's physical focal distance, lens spacing, lens distortion profile, the user's eyesight or eye positions. The startup preset neutralizes software offsets and duplicates the center camera view. True binocular stereo is optional; matching-eye comfort mode reduces stereoscopic depth. Incorrect physical fit can still produce blur or double vision.
- Headset buttons or Bluetooth controllers must generate input events that the mobile browser supports. If the display is inaccessible, configure opt-in head gaze before inserting the phone and allow device motion.
- Continuous voice recognition depends on the actual browser, speech service and microphone permission. The smoke test injects recognized speech; it does not test live speech recognition on an iPhone or Android phone.
- Arbitrary websites still require the existing desktop companion. The unchanged XR3 companion previously passed loopback browser integration, but live cross-device pairing, external websites, capture audio, DRM and third-party services were not retested in XR4.
- Phone fit, real motion/gesture accuracy, frame rate, temperature, battery and long-duration comfort require physical hardware testing. A synthetic camera proves startup, not camera quality.
- No native APK, proprietary headset code or positional 6DoF tracking is included.

## Repeat tests
Run node tests/unit.mjs. For browser smoke tests, set CHROME_PATH to a Chromium-compatible executable and run node tests/headset-smoke.mjs. Some headless builds can stall on continuous WebGL rendering, so the harness controls frame scheduling and explicitly renders for pixel checks.
