---
name: mac-setup
description: Use when connecting a developer's T3 Code to the shared Mac IGNYTEMAC1, adding someone's SSH key to it, or fixing an IGNYTEMAC1 connection, SSH or host key failure.
---

# Mac setup

IGNYTEMAC1 is Ignyte's shared Mac mini for Apple builds, simulators and CI. Each
developer has a standard macOS account named `first.last` and reaches it from T3 Code
over SSH through Tailscale. Their simulators, emulators, caches and T3 data stay in
that account.

Connect T3 to the Mac as an SSH environment. "Link a machine" fails, because each
account's T3 on the Mac is reachable only over SSH. Do not ask the developer to turn on
remote access in the Mac's T3, because that opens their account's T3 to the network.

## Developer steps

Work through these with the developer in PowerShell on their own PC, and stop at each
wait until they confirm. Never read or send a private key; only the `.pub` line leaves
the PC. Do not change Tailscale settings or switch tailnets yourself.

1. `(tailscale status --json | ConvertFrom-Json).CurrentTailnet.Name` must be
   `ignyte.com`, and
   `((tailscale status --json | ConvertFrom-Json).Peer.PSObject.Properties.Value | Where-Object DNSName -like 'ignytemac1.*').Online`
   must be `True`. Wait: an Ignyte admin invites the developer to the tailnet and gives
   them SSH access to the Mac in the tailnet policy. Without that access, SSH times out
   even when the Mac is online. Windows Tailscale joins one tailnet at a time, so warn
   the developer before they switch.
2. Use `$env:USERPROFILE\.ssh\id_ed25519`, or have the developer create it with
   `ssh-keygen -t ed25519 -C "<work email>" -f "$env:USERPROFILE\.ssh\id_ed25519"`. T3
   can use a key with a passphrase only through the Windows ssh-agent service.
3. The developer sends the `.pub` line and their Mac account name to an admin. Wait
   until the admin confirms the key is installed.
4. Trust the Mac's published host key, then test the login with strict checking. If
   SSH reports a different host key, stop and tell an admin. Do not delete the
   `known_hosts` entry to get past it.
   ```powershell
   $kh = "$env:USERPROFILE\.ssh\known_hosts"
   $line = 'ignytemac1.tabby-sturgeon.ts.net ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIGgyDwcgaNUiBaBm0igAe/bA78qgi+/M9+Pp/SOTRtK7'
   if (-not ((Test-Path $kh) -and (Select-String -Path $kh -SimpleMatch $line -Quiet))) { Add-Content $kh $line }
   ssh -o BatchMode=yes -o StrictHostKeyChecking=yes <user>@ignytemac1.tabby-sturgeon.ts.net 'whoami; xcodebuild -version | head -1; echo $ANDROID_HOME'
   ```
   The fingerprint of that key is ED25519 `SHA256:i5QMm1hnu9tSPdAnIAPuKZEyIuC6vb+ON+aFd7uPxd0`.
5. Add this to `$env:USERPROFILE\.ssh\config`, saved as UTF-8 without a BOM, keeping
   existing entries. Check it with `ssh -o BatchMode=yes ignytemac1 whoami`.
   ```
   Host ignytemac1
       HostName ignytemac1.tabby-sturgeon.ts.net
       User <user>
       IdentityFile ~/.ssh/id_ed25519
       ServerAliveInterval 30
   ```
6. The developer adds the environment, because agents cannot: T3 Settings →
   Environments → Add environment → SSH, host `ignytemac1`, name `IGNYTEMAC1`, then
   Connect. The first connection installs T3's runtime on the Mac and takes longer.
7. In any thread, `device_list` must show the Mac as a host with `Pixel_10_API_36`. If
   it lists no iPhone simulator, create one as the `use-mac` skill describes and call
   `device_list` again. Open a device with `device_open`, take a `device_screenshot`,
   and shut down only the device you started.

Report what each check printed. Setup is done when step 7 shows the Mac's devices.

| Symptom | Cause |
|---|---|
| SSH times out | The PC is not on the `ignyte.com` tailnet, or the developer has no SSH access to the Mac in the tailnet policy. |
| `Permission denied (publickey)` | The key is not installed yet, or SSH offers a different key. The Mac refuses passwords. |
| `sudo` or `brew` fails | Expected. Developer accounts are not admins. |

## Admin steps

As the Mac's admin account, run `sudo install -d -m 700 -o <user> -g staff /Users/<user>/.ssh`,
append the key to `/Users/<user>/.ssh/authorized_keys`, then set that file to
`<user>:staff` and mode `600`. A new account also needs the `androidsdk` group and SSH
access to the Mac in the tailnet policy. Get the admin password from the user through
a secret prompt, never through chat, and run `sudo -k` when you finish.
