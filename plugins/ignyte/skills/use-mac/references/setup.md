# Connecting to IGNYTEMAC1

Each developer reaches their own standard account on IGNYTEMAC1, a shared Mac mini,
from their Windows PC. They connect over SSH through the company tailnet, directly or
through T3 Code. "Link a machine" fails for the Mac, because each account's T3
there is reachable only over SSH. Do not suggest turning on remote access in the Mac's
T3, because that opens the account to the network.

Work with the developer in PowerShell on their PC. Only they can change Tailscale, give
an admin their public key, and add the T3 environment, so pause for them at those
points. Never read or send a private key.

1. Tailscale. The Mac must be online in `tailscale status --json`, as a peer whose
   `DNSName` starts with `ignytemac1.`. If it is not listed, the PC is on another
   tailnet or not invited. An Ignyte admin invites the developer and allows them
   port 22 on the Mac in the tailnet policy. Without that access, SSH times out even
   when the Mac is online. Windows Tailscale joins one tailnet at a time, so warn the
   developer before they switch.
2. Key. Use `$env:USERPROFILE\.ssh\id_ed25519`. If it is missing, the developer runs
   `ssh-keygen -t ed25519 -f $env:USERPROFILE\.ssh\id_ed25519` in their own terminal,
   because it prompts for a passphrase. T3 and the `BatchMode` checks below cannot
   prompt, so a key with a passphrase needs the ssh-agent service. The service is off by
   default, so the developer runs
   `Set-Service ssh-agent -StartupType Automatic; Start-Service ssh-agent` in an elevated
   PowerShell, then `ssh-add` in their own. The developer sends the `.pub` line and their account name,
   in the form `first.last`, to an admin, and waits for confirmation.
3. Host key. Windows `ssh-keyscan` cannot negotiate with the Mac, so pin its published
   key. Then log in with strict checking. A conflicting key can mean interception, so
   stop and tell an admin. Do not delete the entry to get past it.
   ```powershell
   $kh = "$env:USERPROFILE\.ssh\known_hosts"
   $h = 'ignytemac1.tabby-sturgeon.ts.net'
   $key = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIGgyDwcgaNUiBaBm0igAe/bA78qgi+/M9+Pp/SOTRtK7'
   $ed = if (Test-Path $kh) { ssh-keygen -F $h -f $kh | Where-Object { $_ -match ' ssh-ed25519 ' } }
   if (-not $ed) { Add-Content $kh "$h $key" }
   elseif (-not ($ed | Where-Object { (($_ -split '\s+')[1..2] -join ' ') -eq $key })) { throw 'known_hosts has a different key for the Mac' }
   ssh -o BatchMode=yes -o StrictHostKeyChecking=yes "<user>@$h" 'whoami; xcodebuild -version | head -1; echo $ANDROID_HOME'
   ```
4. Alias. Add a `Host ignytemac1` entry to `$env:USERPROFILE\.ssh\config` with that
   `HostName`, `User <user>`, `IdentityFile ~/.ssh/id_ed25519`, `IdentitiesOnly yes` and
   `ServerAliveInterval 30`. `IdentitiesOnly` stops SSH offering other keys first. Save
   it as UTF-8 without a BOM, because OpenSSH on Windows misreads a BOM. Check it with `ssh -o BatchMode=yes ignytemac1 whoami`.
Stop here if the developer doesn't use T3: plain SSH now works.

5. T3 device host. This is what lets a thread on the PC stream the Mac's devices. The
   developer goes to Settings → Devices → Add device host, enters name `IGNYTEMAC1`
   and SSH target `ignytemac1`, and runs the connection check. T3 saves it as
   `deviceHosts` in `%USERPROFILE%\.t3\userdata\settings.json` and reloads that file
   live, so you can add the same entry there with id `ignytemac1` if the developer
   asks. It needs `node` on the Mac's non-interactive SSH PATH, which fnm provides;
   check with `ssh ignytemac1 'command -v node'`.
6. T3 environment, optional. Only a developer who wants threads that run on the Mac
   itself needs it. They go to Settings → Environments → Add environment → SSH, enter
   host `ignytemac1` and name `IGNYTEMAC1`, and connect. The first connection installs
   T3's runtime on the Mac and is slow.
7. Devices. Setup is done when `device_list` shows host `ignytemac1` with
   `Pixel_10_API_36` and an iPhone simulator you can open and screenshot. If either is
   missing, create it as the skill describes. The first `device_open` installs T3's
   device tools on the Mac and is slow.

If SSH says `Permission denied (publickey)`, the key is not installed yet or SSH is
offering a different key. The Mac refuses passwords.

## Admin

To install a key, use the Mac's admin account. Run
`sudo install -d -m 700 -o <user> -g staff /Users/<user>/.ssh`, and append the key to
`authorized_keys` there. Then set that file to owner `<user>:staff` and mode `600`,
because sshd ignores keys in a file that others can write. A new account also needs
the Mac's Android SDK group and port 22 on the Mac in the tailnet policy. Get the
admin password from the user through a secret prompt, and run `sudo -k` when you
finish.
