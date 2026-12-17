# SK Vision XR 6.4 validation

The working source is the complete 6.3 release. The public repository was not modified.

## Automated checks

- Run `npm test` with Node 22 or later. The suite exercises search and routing, keyboard and gesture logic, saved items, asset inventory, games, projection, URLs and voice commands. Wheel tests exercise neutral capture, hand order, direction, sideways motion, repeated samples and lost input.
- Run `npm run smoke` with CHROME_PATH set to a Chromium executable. The test uses a temporary local HTTP server, controlled animation timing, software WebGL, synthetic hands, a simulated camera and mocked speech. No external site access is required.
- The browser suite checks direct moves in both eyes, hold selection and cancellation, keyboard reachability, level launch at about 32° downward pitch, Centre, game startup and exit, two-palm wheel steering and pausing on loss. It checks all eight immersive games and six classic arcade modes, and compares comfort eye buffers for eleven built-in worlds.
- Additional Chromium testing used controlled provider responses. It checked typing a title, double-tapping the visible Search key, selecting an embed, requesting playback, advancing, saving, reopening, removing, editing a web search, retaining the exact path and query on a web preview, and navigating to YouTube's official results URL. The test used a fake player, not live YouTube playback.

## Physical checks after uploading

Start the phone in landscape. Confirm XR 6.4. Use the actual camera to lock the wheel while seated. Confirm correct direction, check the tracking-loss pause, recapture neutral, try Centre and look around a panorama. Test both opening modes with a public website. Use Search setup only for official in-headset YouTube API results. Check one video in both eyes and test returning to results. Try a second title.

No physical iPhone, Android, optical headset or real hands were tested. Browser measurements do not establish mobile frame rate, thermal performance, optical fit or correct motion sensing on a particular device. Live Google credentials, real website login, playback permissions, microphone and desktop companion were not exercised in this release. Website embedding and split video depend on third-party policies and browser rendering. Original mode leaves VR.
