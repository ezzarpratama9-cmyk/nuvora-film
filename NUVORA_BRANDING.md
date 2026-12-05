# NUVORA Android branding integration

- App name: NUVORA
- Android applicationId: `app.nuvora.film`
- URL scheme: `nuvora`
- Visual direction: Dark Cinematic Luxury
- Palette: Obsidian `#101116`, Champagne Gold `#D6B875`, Surface `#1B1C23`, Soft White `#F3F1EB`
- Tagline: intentionally omitted

## Assets updated

- `assets/icon.png`: full launcher icon
- `assets/adaptive_icon.png`: adaptive launcher foreground
- `assets/icon_transparent.png`: in-app brand mark
- `assets/splash.png`: splash preview asset
- `assets/bootsplash/`: Android and iOS boot splash logo assets

## Preserved behavior

Provider identifiers, provider repository URLs, stream resolution, playback, download backends, native Kotlin modules, and local storage identifiers were intentionally left intact. References to `valorafilm` inside provider IDs and upstream provider infrastructure are compatibility identifiers, not the Android application ID.

## Update channel

The original upstream release APK uses a different application ID and must not be offered as an in-place NUVORA update. Configure `NUVORA_UPDATE_RELEASES_URL` at build time to a JSON release endpoint compatible with the existing update response shape (`tag_name`, `body`, `assets[]` with APK download URLs). Until configured, the in-app updater safely reports that the NUVORA update channel is not configured.

## Build note

This is a source integration, not a compiled APK. Run the project's normal dependency installation, sandbox build, Expo prebuild, and Android release build in a compatible Node/Java/Android SDK environment. Verify the generated manifest package and install/test on a device before distributing.
