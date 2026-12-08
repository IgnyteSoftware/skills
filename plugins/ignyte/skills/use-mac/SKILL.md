---
name: use-mac
description: Use when building or running iOS, iPadOS, macOS or .NET MAUI Apple builds, Xcode, iOS simulators, Android emulators or macOS CI on the shared Mac IGNYTEMAC1, or connecting T3 Code to it.
---

# Use the Mac

Apple builds and iOS simulators run on IGNYTEMAC1, a shared Mac mini. Each developer
has a standard macOS account there, reached over SSH as `ssh ignytemac1`. If that
alias, the host key or T3's device host is missing, follow [setup](references/setup.md).

Work through T3 whenever T3's device tools are loaded, unless the developer asks for
plain SSH. T3 reaches the Mac in two ways, and a thread on the PC needs only the first:

- Device host `ignytemac1`. `device_list` shows the Mac's simulators and emulators, and
  `device_open` streams one to the developer's Device panel. Drive it with the
  `agent-device` command that returns, and build and install over `ssh ignytemac1`.
- SSH environment IGNYTEMAC1. A thread there runs on the Mac itself. Only the developer
  can start one, from T3's UI; `t3_thread_launch` and "Link a machine" can't reach it.

Without T3, run everything over `ssh ignytemac1`. Drive devices with `xcrun simctl` and
`adb`, and copy screenshots back with `scp` to look at them.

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
