# XR6 validation report
Build: 6.0.0 (17 December 2026)

## Completed checks

- All changed JS/MJS files parse with Node.js `--check`.
- `npm test` passes the original tracking and placement suites and new XR6 logic suites:
  - Pinch thresholds and repeat prevention, air double click, fresh-frame point/hold, relocation gating and URL validation.
  - Construct all 12 environment options with real Three.js objects, verify visibility and batching, run scenery animations, test photo texture creation.
  - Construct all 8 immersive 3D games with a Three.js scene and camera, invoke gameplay updates and action, verify disposal, score in Hoop Arena, Bowling Pro and Mystery Escape.
  - Expanded Jarvis command grammar, one command completion, microphone denial state, text command fallback with simulated SpeechRecognition.
  - YouTube URL validation, public PeerTube stream selection and instance search and Wikipedia pagination with mocked API responses. These checks do not prove live external endpoint availability.
- Service worker local resource list verified against archive files.

## Not verified on actual hardware

The expanded `npm run smoke` suite is included and tests the old XR5 interaction paths plus new environments and games. It could not execute here: the installed Chromium launcher points at a missing executable; the alternate browser could not connect to the local test server. No real rendered screenshot, optical calibration, actual iOS speech recognition, live YouTube/PeerTube playback, remote capture/audio, WebRTC connection or phone performance has been validated for this release. XR5 gesture algorithms are retained, with new game-specific point-hold handling.

No claim of console-grade realism or universal embedded browser support is made. The scenes use original procedural geometry and textures. Graphics presets and local photo imports are provided to tune visuals.

## Device acceptance checklist

1. Upload the complete archive contents to the GitHub Pages repo root, including the new JS, sw.js, .nojekyll, vendor, companion and tests folders. Confirm XR 6 on launch.
2. Start in Safari on iPhone and Chrome on Android. Grant permissions when requested. Check auto clarity, point-and-hold, menu, window placement, resize, close and recovery.
3. From Home open Games. Test all eight new games and Classic arcade. Verify aim, action, pause, restart, exit, score and best score. Verify a stationary pointer does not repeatedly trigger UI. Check graphics Performance/Balanced/Auto/Ultra.
4. Select each environment and rotate head while seated. Check both lenses for clear alignment. Import a personal 2:1 photo. Confirm Home exits safely.
5. Enable Jarvis from a real tap before inserting phone. Say “Hey Jarvis, open games” then “Hey Jarvis, play Neon Drift”. Test one command, typed command and quick shortcuts if speech fails. Confirm mic status and stop command.
6. Play a known compatible local MP4, public direct media URL and public PeerTube link. Try search from a reachable instance. Test play/pause, seek and local 180°, 360° and correctly encoded SBS video. Check CORS errors and fallback messages.
7. Enter a YouTube link. Verify explicit Watch on phone opens only the normal official player. Test a permitted video and playback controls. Confirm that selecting YouTube itself does not unexpectedly exit headset.
8. Start the isolated companion on a laptop. Approve only your phone. Browse a known site with clicks and scrolling. Select the dedicated content tab for live capture, tick audio; verify video, sound, input and fallback on switching tabs. Test the separate view-only cast.
9. Test offline shell only after a successful online load. Hand-tracking models and speech services need internet unless browser already cached the required components.

If the browser smoke test is available on your laptop: run `npm test` then `npm run smoke` with a supported Chrome/Chromium binary (set CHROME_PATH if needed). Use the included companion check against a running local companion in headless test mode.
