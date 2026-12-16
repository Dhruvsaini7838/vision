# SK Vision

SK Vision is a static browser app for camera passthrough, floating apps, hand controls, air drawing and 3D games. It adds split-screen headset support to [Sudhakaran7’s original SK Vision](https://github.com/Sudhakaran7/SK-Vision). Original copyright and attribution are in the [MIT licence](LICENSE).

## Start

Open the deployed HTTPS site in current iPhone Safari, Android Chrome or Brave. Desktop Chrome is suitable for development. Grant camera and, where prompted, motion access. If the camera cannot open, choose **Continue without camera** and use touch or head control. Weather can optionally use your location.

- **Smartphone Mode** opens the full-screen phone workspace, with the original floating web and media embeds. Tap **Menu → Apps** to open the launcher, or hold an open palm.
- **VR Headset Mode** draws a landscape view for each lens. Sit down, rotate the phone, clear the rear-camera opening and mount it in the headset. Passthrough is for seated use. Walking, driving and navigating obstacles are unsafe.
- Switch via **Menu → Enter headset** or the headset’s **Exit VR** button. Desktop users can also press Escape to exit. When motion data is absent, drag empty space in the headset view to look around.

## If headset text is blurry or menus are hard to reach

1. Tap **Auto setup** at startup, or use **Settings → Auto setup** inside the headset. It recenters the workspace, restores a readable window size and asks the camera for 1080p. It preserves your saved IPD and eye-centre offsets. Menus and windows start at matching depths in both eyes for easier reading. Virtual 3D objects still use stereo. **Stereo panels** in Calibration restores stereo depth to the windows.
2. Pinch and hold the **Drag** strip with your thumb and index finger, or touch and drag it. **Menu +** and **Menu −** resize the launcher. The lower bar's **Zoom +** enlarges the open window. Pinch apart with two hands or two touches on a grabbed window to resize it. Double-tap empty space to bring Apps back into view.
3. If a calibration target still looks blurry with only one eye open, seat the phone flat and centred and adjust the headset's physical focus, if available. If each eye is sharp on its own but you see two targets together, adjust the eye-centre controls in **Calibrate headset**. Auto setup uses screen size and phone orientation. Your browser cannot measure the headset optics or focus the lenses.

### Jarvis voice controls

Tap **Enable Jarvis** and grant microphone access before mounting the phone. Look straight ahead and say **“Hey Jarvis, calibrate it.”** The same preset is available from **Auto setup** without a microphone. You can also say **“Hey Jarvis, open menu,” “zoom in,” “zoom out,” “bring my screen here,” “show alignment grid,”** or **“stop listening.”** Include the wake phrase for each command or pause briefly after saying **“Hey Jarvis.”** Browser speech support varies, and the browser may send microphone audio to its speech service. The page stops listening when it goes into the background. [Web Speech API guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

## Landscape, YouTube and browsing

Allow screen rotation and turn the phone sideways. In headset mode the windows stay level while you look around. Open **Full menu → Level view** if you rotate the phone after launch. **Full menu** on the dock brings YouTube, Browser, Cast a tab, Local cinema and workspace tools into reach. **All apps** opens the paged launcher.

- Say **“Hey Jarvis, open YouTube and place it in front of me.”** Choose **Video URL** to enter a link, then **Watch on phone** to play it with the YouTube controls. Choose **Return to headset** when finished.
- Choose **Search YouTube** or say **“Hey Jarvis, search YouTube for guitar lessons.”** On the phone, tap **Open YouTube** to see the results.
- Say **“Hey Jarvis, open browser.”** Select **Full browser**, enter a URL or search, then tap **Open in browser**. The regular mobile browser handles navigation, tabs and sign-in. Switch back to the SK Vision tab to resume.
- To watch a browser tab **inside both lenses**, open [the cast page](cast.html) on your computer. Click **Start casting**, select your browser tab and enable tab audio if offered. On the phone choose **Full menu → Cast a tab → Enter code**, enter the four digits and press **Enter**. Select **Sound** on the receiving panel for audio. Navigate and play videos on the computer. Availability of captured audio and protected video depends on the browser and provider.
- More voice commands include **“Hey Jarvis, open full menu,” “Hey Jarvis, cast a tab,” “Hey Jarvis, level the view,”** and **“Hey Jarvis, open local cinema.”**

## Calibrate your headset

1. On the startup screen, choose **Calibrate headset** before mounting the phone. Set field of view and screen scale, then start with radial correction at zero.
2. In headset mode, open **Settings → Alignment grid** for a live target. Use **Settings → Calibration** to adjust the display distance between eye targets, each eye’s horizontal offset, shared vertical alignment and radial correction. Adjust one setting at a time.
3. Set virtual IPD in millimetres. This controls virtual scene depth. The separate display offsets align the centres of the rendered images to the lenses. Stop and recalibrate if the two images are difficult to fuse.
4. Adjust camera crop, zoom and alignment while looking at a stationary reference. **Camera height** is a requested resolution and the phone chooses the closest supported mode. Use **Recenter** while looking straight ahead to arrange the workspace again.
5. Adjust the window distance, keyboard size and distance, cursor size, pinch thresholds or tracking rate as needed. Changes are stored on the current browser origin. Use **Reset defaults** in either calibration view to restore them.

## Controls

| Input | Action |
| --- | --- |
| Point with index finger | Move the cursor. |
| Thumb and index pinch, then release | Select a control. Pinch an empty part of YouTube’s window to toggle playback. |
| Double pinch an empty part of a window | Bring it forward or return it to its previous position. |
| Hold and move a pinch | Move a window or rotate a 3D object. Release to drop it. |
| Pinch with both hands and change the gap | Resize the window or object. The second pinch also lets you reposition a grabbed object. |
| Hold a steady open palm | Open Apps. Hold a closed fist briefly to dismiss the launcher. |
| Extend index and middle fingers, then move vertically | Scroll the phone menu or change headset menu pages. Scrolling an embedded page from the parent window requires same-origin access. Touch scrolling remains available in the phone view. |
| Extend index and middle fingers, then swipe horizontally | Switch windows. |
| Point steadily at a button | Select after the hand dwell. |
| Aim your head at a button and wait | Select after the gaze dwell. Gaze uses phone rotation and the centre cursor. |
| Tap either eye view or the phone UI | Activate a control. In headset mode, drag an empty part of a window to move it. |

Use **Settings → Controls** to cycle Combined, Hands and Head. With motion available, Combined uses gaze when hand tracking has no active cursor. **Camera** releases or reopens the camera. **Passthrough** hides or shows the background while allowing hand tracking to remain active. **Reduced graphics** lowers the rendering resolution and limits inference frequency, and **Frame rate** shows a performance readout. One MediaPipe detector processes up to two hands locally with GPU-to-CPU fallback. The pinned Three.js, model and WebAssembly downloads require internet access.

## Apps and media

- **Browser and Maps** have a URL bar, built-in search providers, bookmarks, tabs and navigation history. **Type address** opens the virtual keyboard. **View on phone** opens the single live iframe for viewing, and **Open externally** handles sites that block embeds. Embedded-site navigation stays inside the iframe and can differ from the app’s own tab history.
- **YouTube, Spotify and Markets** keep their service embeds in Smartphone Mode. In VR, their stereo windows expose native SK Vision controls and launch the actual embed via **Watch on phone** for YouTube or **View on phone** for the other apps. Use **Return to headset** to go back. YouTube URL input, transport and volume use the existing player integration. Provider permissions, connection, region, autoplay rules and user-activation requirements still apply.
- **Local cinema** plays compatible files in a stereo window with the same movie frame in both eyes. It can also display monoscopic equirectangular 360° video around you. Choose the file with a finger tap if the browser requires one. **Cinema** darkens the background.
- **Screen cast** displays a shared WebRTC video stream in either mode. Open `cast.html` in a desktop browser that supports screen sharing, select a screen or window and enter the four-digit code from the sender in SK Vision. PeerJS signalling and network reachability are required. Audio depends on sender and receiver browser capabilities.
- **Keyboard** supports QWERTY, letters, numbers, symbols, case, arrows, delete and enter. It can target website, YouTube and cast fields. Press Enter to submit the targeted field. A physical keyboard also works in supported fields. Typed text is not sent to an analytics service. Navigated URLs, bookmarks and the restored workspace are kept locally.
- **Air draw** uses a pinch and the index fingertip. Change colour and brush size, draw freehand or in lines, undo or clear. **Keep drawings** includes drawings in the locally saved workspace.
- **Pop game**, **3D objects**, **Space**, **Clock**, **Weather**, **Snapshot** and the **Instagram**, **X** and **Netflix** handoffs are available from Apps. The headset snapshot captures its left-eye view. External sites and file actions may require a touch.
- Window controls include size, distance, minimise, maximise and close. Use **Next window** or Apps to reopen a minimised window. **Save workspace** stores supported panel placement, 3D objects and content references on this device. Live streams, temporary files and embedded-page sessions are subject to browser and provider lifetime.

## Browser and hardware limits

The two eye cameras use off-axis stereo for virtual objects. App panels use matching views in the default reading mode, with stereo depth available in Calibration. One rear camera supplies the same real-world picture to both eyes, so real objects have no camera-derived binocular depth. Head movement is rotational. There is no translation or eye sensor input. Lens correction is a radial approximation that must be adjusted for the device and headset.

Mobile browsers differ in orientation lock, immersive fullscreen, motion permission, storage, media decoding and iframe handling. Rotate manually when a browser cannot lock landscape. Protected or cross-origin frames use the phone handoff because their pixels are unavailable to the stereo renderer. Camera and tracking responsiveness depend on the device, lighting and lens alignment.

## Deploy and verify

Publish the contents of the inner SK-Vision repository directory with `index.html`, `cast.html`, the JavaScript modules and `.nojekyll` at the publishing root. In GitHub **Settings → Pages**, choose **Deploy from a branch**, the branch with these files and **/(root)**. Open the resulting HTTPS site. No build, backend or API keys are needed. For desktop development, serve the directory with any local static server and use the loopback URL. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Run `node tests/headset-smoke.mjs --live-hands` using Node.js 22 or later and Chrome. Set `CHROME_PATH` if Chrome is installed somewhere other than the default Windows path. The test starts a disposable loopback server and browser profile. It uses a synthetic video source and simulated input. It covers phone startup, switching to headset mode, recovery after camera denial, shared camera frames, stereo output and touch routing, keyboard, simulated hand and head input, saved calibration and real MediaPipe inference on synthetic frames.

Physical verification still needs an iPhone or Android device in the SHINECON. Check both landscape orientations, camera visibility, alignment through both lenses, two real hands, release and re-entry, gaze selection, motion permission, playback and sustained frame rate. Confirm actual casting and provider playback with the intended devices and accounts.
