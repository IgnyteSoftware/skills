---
name: use-mac
description: Use when doing anything with iOS, iPadOS, macOS or .NET MAUI Apple builds, Xcode, an iOS simulator, Android emulators on the shared Mac, or a macOS CI runner.
---

# Use the Mac

Ignyte's developers work on Windows, so all Apple builds and iOS simulators run on
IGNYTEMAC1, the shared Mac mini. Run Mac commands in a thread in the developer's
IGNYTEMAC1 SSH environment, so they run in that developer's own macOS account. If the
developer has no IGNYTEMAC1 environment or it cannot connect, use the `mac-setup` skill
first.

Do not use "Link a machine" for the Mac, and do not turn on remote access in its T3.
Each account's T3 there is reachable only over SSH.

The Mac has Xcode 27.2 with iOS 27.2 simulators, the Android SDK at
`/opt/android-sdk`, Temurin JDK 21, .NET SDKs 8 to 11 with the MAUI workload,
PowerShell 7, and fnm with Node 24. `/etc/zshenv` sets `ANDROID_HOME`, `JAVA_HOME` and
`PATH`, so run commands in zsh. A project's `.nvmrc` or
`.node-version` picks the Node version; run `fnm install` when it is missing.
Developer accounts have no sudo and no Homebrew. Ask an Ignyte admin for system tools
instead of installing private copies. To clone private repositories, the account needs
its own GitHub SSH key on the Mac, which the developer adds to GitHub.

Drive simulators and emulators through T3's device tools, so the developer can watch
in the Device panel. `device_list` shows the Mac as an SSH device host. Use
`xcodebuild`, `simctl`, `adb` and `dotnet` over SSH only for builds, installs, logs
and test runners. Each account has the Android emulator `Pixel_10_API_36`. If no iPhone
simulator exists, run
`xcrun simctl create "iPhone 18 Pro" "iPhone 18 Pro" com.apple.CoreSimulator.SimRuntime.iOS-27-2`.

Three developers share the Mac's memory. Keep emulators at `hw.ramSize=2048`, and shut
down your devices when you finish. At 03:00 each night a job shuts down every simulator
and emulator and deletes Xcode DerivedData older than 14 days, so do not leave long
device jobs running overnight.

For CI, macOS jobs use `runs-on: [self-hosted, macOS, ARM64]`. That runner is
IGNYTEMAC1, the only Mac runner. It runs one job at a time and has the same tools.

Tell the developer which account and device you used, and show a screenshot from
`device_screenshot` when you ran an app.
