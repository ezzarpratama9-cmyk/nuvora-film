# NUVORA GitHub Actions APK build

## What this workflow does

- Runs on every push to `main`, and can also be started manually from Actions.
- Installs Node.js 22, Java 17, and Android SDK on GitHub's runner.
- Installs the locked npm dependencies, rebuilds the provider sandbox, and generates the Android project with Expo Prebuild.
- Builds a signed ARM64 release APK.
- Updates the rolling Git tag `latest` and replaces the APK assets in the GitHub Release named `latest`.
- Increments Android `versionCode` on each Actions run (`193 + GitHub run number`) so later APKs can update earlier NUVORA installs.

## One-time repository setup

1. Push the contents of this project to the root of a GitHub repository.
2. Open **Settings → Secrets and variables → Actions → New repository secret**.
3. Add these secrets:

| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Base64 text of your persistent `.jks` / `.keystore` file |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Alias inside the keystore |
| `ANDROID_KEY_PASSWORD` | Password for that alias |
| `TMDB_API_KEY` | Optional TMDB API key, if the app needs it |

Create the signing key only once and keep a secure offline backup. Never regenerate it for later releases: Android requires the same signing certificate for in-place app updates.

Example to create a key on a computer with Java installed:

```bash
keytool -genkeypair -v \
  -keystore nuvora-upload.jks \
  -alias nuvora \
  -keyalg RSA -keysize 2048 -validity 10000
```

Convert it to Base64:

```bash
base64 -w 0 nuvora-upload.jks
```

Copy the Base64 output into the `ANDROID_KEYSTORE_BASE64` secret. On macOS, use `base64 nuvora-upload.jks` instead of `base64 -w 0`.

## Run the build

- Push a commit to `main`, or
- Open **Actions → Build NUVORA APK → Run workflow**.

After a successful run, open **Releases → NUVORA - Latest Android Build** and download `NUVORA-<run-number>-armeabi-v7a.apk` untuk ARM 32-bit atau `NUVORA-<run-number>-arm64-v8a.apk` untuk ARM 64-bit.

## Important notes

- This project configures release ABI splits for `armeabi-v7a` (ARM 32-bit) and `arm64-v8a` (ARM 64-bit). Choose the APK matching your phone's CPU architecture.
- The workflow updates a rolling `latest` release and force-moves the `latest` Git tag. Do not use that tag for a separately versioned source-code release.
- Keep `versionCode` at its baseline (`193`) in `app.config.js`; the workflow supplies a higher CI value at prebuild time.
- The existing in-app updater is separate from GitHub's Releases page. It remains disabled until `NUVORA_UPDATE_RELEASES_URL` is configured to a compatible JSON endpoint.
- GitHub Actions cannot upload a signed release until the four Android signing secrets are configured.
