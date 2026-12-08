---
name: use-mac
description: Use when building or running iOS, iPadOS, macOS or .NET MAUI Apple builds, Xcode, iOS simulators, Android emulators or macOS CI on the shared Mac IGNYTEMAC1, or connecting T3 Code to it.
---

# Use the Mac

Apple builds and iOS simulators run on IGNYTEMAC1, a shared Mac mini. Each developer
has a standard macOS account there that T3 reaches as their IGNYTEMAC1 SSH environment.
Run Mac commands in a thread in that environment, not through "Link a machine". If the
developer has no such environment, or SSH or the host key fails, follow
[setup](references/setup.md).

`/etc/zshenv` sets the SDK paths, so run commands in zsh. Developer accounts can't use
sudo or Homebrew; ask an Ignyte admin for a missing system tool rather than installing
a private copy, which would drift from CI.

Each account should have an iPhone simulator and the Android emulator
`Pixel_10_API_36`. To create a missing simulator, run `xcrun simctl create` with the
newest runtime from `xcrun simctl list runtimes`. To create the emulator, run
`echo no | avdmanager create avd -n Pixel_10_API_36 -k "system-images;android-36;google_apis_playstore;arm64-v8a" -d pixel_10`,
then add `hw.ramSize=2048` to `~/.android/avd/Pixel_10_API_36.avd/config.ini`. Three
developers share the Mac's memory, so never raise an emulator above 2 GB, and shut
down your devices when you finish. A job at 03:00 shuts down every device and clears
old DerivedData.

macOS CI jobs use `runs-on: [self-hosted, macOS, ARM64]`. That is this Mac, the only
Mac runner, and it runs one job at a time.
