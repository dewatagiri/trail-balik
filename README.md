# trail-balik

Trail Balik: offline trail map, track recorder and way back to start, for hashers.

- Web version: https://dewatagiri.github.io/trail-balik/ (served from the repo root on `main`).
- Android test app: built by GitHub from the `android-app` branch. Download link:
  https://github.com/dewatagiri/trail-balik/releases/download/android-test/TrailBalik-test.apk

The Android app wraps the same `index.html` (Capacitor). Only the GPS recording is native, so it keeps
recording with the screen locked. The three maps are built into the app.

Test builds are signed with `android/app/trailbalik-test.keystore` so each new APK installs over the
last one. Before the Play Store, switch to a private signing key.
