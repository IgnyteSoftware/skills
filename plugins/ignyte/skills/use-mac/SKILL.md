---
name: use-mac
description: Use when doing anything with iOS, iPadOS, macOS or .NET MAUI Apple builds, Xcode, an iOS simulator, Android emulators on the shared Mac, or a macOS CI runner.
---

# Use the Mac

Ignyte's developers work on Windows, so Apple builds and iOS simulators run on
IGNYTEMAC1, a shared Mac mini. Each developer has a standard macOS account there that
T3 reaches as their IGNYTEMAC1 SSH environment. Run Mac commands in a thread in that
environment, not through "Link a machine". If the developer has no such environment,
or it won't connect, use `mac-setup`.

The Mac has Xcode 27.2 with the iOS 27.2 runtime, the Android SDK at
`/opt/android-sdk`, Temurin JDK 21, .NET SDKs 8 to 11 with MAUI, PowerShell 7, and
Node through fnm. `/etc/zshenv` sets the SDK paths, so run commands in zsh. Developer
accounts cannot use sudo or Homebrew. Ask an Ignyte admin for a missing system tool
rather than installing a private copy, which would drift from what CI uses. To clone
private repositories, create an SSH key in the developer's Mac account and have the
developer add its public key to GitHub.

The Mac appears in `device_list` as an SSH device host. Each account has the Android
emulator `Pixel_10_API_36`. If it has no iPhone simulator, create one with
`xcrun simctl create "iPhone 18 Pro" "iPhone 18 Pro" com.apple.CoreSimulator.SimRuntime.iOS-27-2`.

Three developers share the Mac's memory, so keep emulators at 2 GB of RAM and shut
down your devices when you finish. A job at 03:00 shuts down every device and clears
old DerivedData, so device runs left overnight are lost.

macOS CI jobs use `runs-on: [self-hosted, macOS, ARM64]`. That label set is this Mac,
the only Mac runner, and it runs one job at a time.
