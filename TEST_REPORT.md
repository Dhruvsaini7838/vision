# SK Vision XR 3 verification

Source baseline: Dhruvsaini7838/vision, commit 8d9da6d. Full source archive retrieved and extended. Upstream MIT license retained.

## Completed tests
- JavaScript syntax checks for root, companion and test modules.
- Unit tests: fresh-frame pinch arming, closing and releasing, tracking-loss cancellation, duplicate-frame rejection, URL validation, YouTube search and voice command parser.
- Chrome for Testing 145 headless smoke test, loopback served at GitHub Pages-style subpath:
  - Calibration settings saved and headset launches without camera; voice consent simulated with a mock recognition API.
  - Physical screen-coordinate right-eye tap opens VR keyboard; destination dialog remains closed.
  - Destination persisted before mock pairing; navigation and scrolling messages sent to mocked connection.
  - Four new 3D environments produced nonempty left and right eye render buffers.
  - Six games launch and produce interactive game canvas; hoop and drum scoring verified.
  - Actual headset screen-coordinate tap scores in Drums.
  - Explicit VR exit and no uncaught application exceptions before exit.
  - VR starts with a synthetic rear-camera stream.
- Desktop companion integration using Playwright 1.62.1 and Chrome for Testing 145: real local test fixture navigation, mouse click, text insertion, form submission, JPEG streaming endpoint and unauthorised endpoint rejection. The fixture uses loopback. A short delay allows same-document navigation to complete; current URL updates also travel in frame headers. Repeat using tests/companion-check.py while the companion is running, with Python 3.

## Not verified on physical hardware
- Phone headset fit, iPhone/Android browser permissions and orientation behavior, optical correction, physical gesture accuracy and sustained heat/battery usage.
- Actual microphone recognition service, including continuous listening on specific mobiles. The test uses a fake voice API.
- Remote end-to-end WebRTC pairing across real devices/network, STUN/NAT availability, tab capture audio, latency or DRM playback.
- Each third-party website and all original third-party embeds.
- Subjective VR quality, field of view, 6DoF positioning, motion comfort.

## Known limitations
- Arbitrary websites require a desktop companion for the interactive stereoscopic browser panel. Interactive mode sends rendered images at about 10-12 FPS without audio. Use view-only browser tab casting for video audio where browser/OS permits it.
- Scenes are procedural 3D environments; games are original arcade experiences on spatial surfaces, not full room-scale experiences.
- No proprietary HyperMagic/HyperXR/Wolvic code or APK is included.
- Individual phone browsers may disable voice, motion, playback/fullscreen, or other features. The application provides touch and explicit gaze alternatives but cannot override OS permission prompts.
