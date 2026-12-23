<div align="center">
<h1>Pip-Boy 3000 Companion</h1>

<a href="https://www.paypal.com/donate/?hosted_button_id=YCQRQCCNQGCHY">
  <img src="https://img.shields.io/badge/PayPal-Donate-blue?logo=paypal&logoColor=white&style=for-the-badge" alt="PayPal"></a>
<img alt="GitHub package.json version" src="https://img.shields.io/github/package-json/v/AidansLab/PipBoy3000Companion?style=for-the-badge&filename=CompanionApp/package.json">
<img alt="GitHub Downloads (specific asset, all releases)" src="https://img.shields.io/github/downloads/AidansLab/PipBoy3000Companion/Pip-Boy_Sync.exe?style=for-the-badge">
<p></p>
<img alt="GitHub License" src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-blue?style=flat-square&link=https%3A%2F%2Fgithub.com%2FAidansLab%2FPipBoy3000Companion%2Fblob%2Fmain%2FLICENSE">
<img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/AidansLab/PipBoy3000Companion?style=flat-square">
<img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/AidansLab/PipBoy3000Companion?flat-square">
<img alt="GitHub forks" src="https://img.shields.io/github/forks/AidansLab/PipBoy3000Companion?style=flat-square">


</div>

Sync your **Fallout: New Vegas** and **Fallout 3** player stats and inventory to [The Wand Company's Pip-Boy 3000](https://www.thewandcompany.com/pip-boy-3000/) replica in real-time over USB.

> **⚠ DISCLAIMER**: This is an unofficial fan project. Not affiliated with or endorsed by Bethesda Softworks, The Wand Company, or any other entity.

> **⚠ WARNING**: Compatibility with mods and modpacks that add or modify items and/or modify gameplay is not guaranteed. YUP is specifically known to have issues because the mod changes the formid's on some vanilla items. I am one person, so bugs are innevitable, please open an issue if you run into any bugs or errors. Donations help me to continue this project.

## How It Works

```
┌──────────────────┐  TCP (localhost)  ┌──────────────────┐    USB Serial    ┌──────────────────┐
│   Fallout 3/NV   │ ───────────────── │  Companion App   │ ──────────────── │  Pip-Boy 3000    │
│  (FOSE/NVSE DLL) │  JSON snapshots   │    (Node.js)     │    JS commands   │   (Espruino)     │
└──────────────────┘                   └──────────────────┘                  └──────────────────┘
```

1. **Game Plugin** (C++ DLL) hooks into Fallout via FOSE/xNVSE, reads player state on update
2. **Companion App** (Node.js) receives JSON snapshots over a local TCP connection (127.0.0.1, port 30101), diffs against previous state
3. **Pip-Boy commands** Espruino commands are sent over USB serial to update the device

### You can find an in depth feature walkthrough [here](https://www.youtube.com/watch?v=HOHzIO06UVo)

## Initial Setup
- Download the latest companion app (`Pip-Boy_Sync.exe` for Windows, `Pip-Boy_Sync.AppImage` for Linux) from the [Releases page](https://github.com/AidansLab/PipBoy3000Companion/releases)
- Install [NVSE](https://www.nexusmods.com/newvegas/mods/67883?tab=files) or [FOSE](https://www.nexusmods.com/fallout3/mods/8606?tab=description) depending on your game, if using Fallout 3 GOTY Edition, the [Anniversary Patcher](https://www.nexusmods.com/fallout3/mods/24913) is needed for FOSE support.
- Install the latest plugin version from Nexus Mods for [Fallout New Vegas](https://www.nexusmods.com/newvegas/mods/98176) or [Fallout 3]() by clicking the Mod manager download (currently unavailable as the mod is being approved by Nexus. The mod zip is included on the Releases page temporarily), alternatively manually download and install the ZIP via your mod managers manual mod install, or manually install the DLL from the [Releases page](https://github.com/AidansLab/PipBoy3000Companion/releases) to your NVSE/FOSE plugins folder.
- Plug in your Pip-Boy 3000 with a USB C cable, make sure to use a USB cable that supports data transfer, not just charging. The one that came with your Pip-Boy works great.
- Make sure your Pip-Boy is set to the same mode as the game you want to sync with by going to DATA>Settings>Pip-Boy mode and selecting New Vegas or Fallout 3.
- Open the companion app and click "Install Companion Menus & Boot Patch" to install the companion firmware to your device. Wait for it to reboot and connect to the app.
- Launch your game via your mod manager, or script extender loader (nvse_loader.exe/fose_loader.exe).

### Linux
The companion app also runs natively on Linux as an AppImage, while the game itself runs through Wine/Proton as usual. The plugin and app talk over a local TCP connection (`127.0.0.1`, port 30101), which Wine/Proton exposes to the Linux side, so there is nothing extra to set up for the game.
- Download `Pip-Boy_Sync.AppImage` from the [Releases page](https://github.com/AidansLab/PipBoy3000Companion/releases), make it executable (`chmod +x Pip-Boy_Sync.AppImage`, or right click > Properties > Permissions), and run it.
- Install the NVSE/FOSE plugin into the game as above (through your mod manager under Proton, or by hand into the game's `Data/NVSE/Plugins` or `Data/FOSE/Plugins` folder).
- Allow access to the Pip-Boy's USB serial port. Linux does not let normal users open `/dev/ttyACM*`, and ModemManager can grab the device first. Run this once in a terminal, then unplug and replug the Pip-Boy (the app shows the same command if it can't open the port):
```bash
echo 'SUBSYSTEM=="tty", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="5740", TAG+="uaccess", ENV{ID_MM_DEVICE_IGNORE}="1"' | sudo tee /etc/udev/rules.d/99-pipboy.rules && sudo udevadm control --reload && sudo udevadm trigger
```
- If the game's sync port is already in use, set `PIPBOY_SYNC_PORT=<port>` for both the game (Steam launch options: `PIPBOY_SYNC_PORT=<port> %command%`) and the app.
- If the AppImage won't start on a recent Ubuntu/Debian (an AppArmor user namespace restriction), launch it with `--no-sandbox`.

### Post-Setup Usage
 - Set the Pip-Boy mode for the Fallout you will be playing
 - Open the companion app
 - Start the Fallout you chose
 
 Note: If you have factory reset or updated your Pip-Boy, you will need to click "Install Companion Menus & Boot Patch" first.

<br>

> ⚠ NOTE: To restore to stock Pip-Boy OS:
> -  Go to the [official TWC upgrade page](https://www.thewandcompany.com/pip-boy/upgrade/#)
> - Click Fallout 3 / New Vegas
> - Then click Advanced options
> - Click Factory Reset

## Known Issues
- Equip/unequip sounds on Pip-Boy can sometimes be delayed slightly
- Dropping or picking up many items at once (20+) can cause the Pip-Boy to freeze for about 2-3 seconds after the last item is picked up/dropped.
- Holotapes may suffer from memory issues, and have been known to crash the Pip-Boy when loading. (This issue is largely eliminated, but might still be present under certain conditions, so is kept as a warning)
## Limitations
- YUP is known to cause issues because it changes Form IDs on some vanilla items.
- XP does not sync on every change, and only updates on a full sync, load sync, or on level up.
- Bleak Venom is not usable from the Pip-Boy due to issues with how the game handles usage.
- Version 1.1.0 added support for Tale of Two Wastelands, however, due to the nature of the Pip-Boy, restored cut items, and custom items will not show on the Pip-Boy. Also, slots 40-45 of your mod order should not be populated with mods that add items.

## Building From Source

### Prerequisites
- Node.js 18+
- Visual Studio 2022+

### Desktop UI (Windows executable)
```bash
cd CompanionApp
npm install
npm run build-fw              # Build firmware files
npm run build:win             # Build portable .exe in release/
```

### Desktop UI (Linux AppImage)
The AppImage can only be assembled on Linux, so on Windows build it in a container (Docker Desktop, with the repo mounted) or WSL:
```bash
cd CompanionApp
npm install
npm run build-fw
npm run build:linux:dir       # Windows or Linux: unpacked app only, for a quick check
docker run --rm -v "<path to repo>:/repo" -w /repo/CompanionApp node:20-bookworm   npx electron-builder --linux AppImage --config electron-builder.config.cjs --config.npmRebuild=false
```
On a Linux machine, `npm run build:linux` builds `release/Pip-Boy_Sync.AppImage` directly. Skip the icon step in the container: it is generated by `npm run build:linux`/`build:win` on the host, and `sharp` only has the host's binaries.

### Install companion firmware (CLI)
```bash
npm run build-fw
npm run flash-fw
```

## Building the Game Plugins

Both game plugins require:
- Visual Studio 2022+ with C++ Desktop Development (includes CMake)
- xNVSE's SDK is a bundled submodule: `git submodule update --init`
- FOSE's SDK is not on GitHub - download it from [fose.silverlock.org](https://fose.silverlock.org)
  and extract it to `GamePlugin/FOSE` (containing `fose/` and `common/` directories)

The Visual Studio solutions are **generated by CMake** (they contain
machine-specific paths, so they are not committed) - run the matching
configure command once from a Developer Command Prompt in `GamePlugin\`,
then either build on the command line or open the generated `.sln`.
Each build tree contains only its own game's plugin.

### Fallout: New Vegas (xNVSE)
```bash
cmake -S . -B build-nv -A Win32 -DBUILD_FO3_PLUGIN=OFF
cmake --build build-nv --config Release
```
- Or open `build-nv\FalloutPipBoySync.sln` and Build -> Build Solution
- The DLL will be built to `build-nv\Release\Pip-Boy_Sync_NV_by_Aidans_Lab.dll` (install to `Data\NVSE\Plugins\`)

### Fallout 3 (FOSE)
```bash
cmake -S . -B build-fo3 -A Win32 -DBUILD_NV_PLUGIN=OFF
cmake --build build-fo3 --config Release
```
- Or open `build-fo3\FalloutPipBoySync.sln` and Build -> Build Solution
- The DLL will be built to `build-fo3\Release\Pip-Boy_Sync_F3_by_Aidans_Lab.dll` (install to `Data\FOSE\Plugins\`)

### Notes Before Contributing
Contributing is fully encouraged, but before opening a PR, there are a few tests you should run to make sure it's ready for release. Make sure your PR includes the following:
- Memory usage before and after your addition(s) in STATS, ITEMS, and DATA
- The built size of any firmware file you changed (printed by `npm run build-fw`), before and after
- A rough estimation of the impact on initial and live sync speed, and/or extra data being pushed
- A detailed explanation of what your addition(s) does, and how it does it

Also make sure to confirm you've tested:
- Both Fallout 3 and New Vegas modes, including switching modes in Settings without rebooting
- TTW compatibility, if your addition(s) touches anything game sync related
- A full sync (connecting, loading a save) as well as live changes while playing
- The Pip-Boy while disconnected, including pre-sync data restore
- No errors in the companion log or on the device while using the Pip-Boy

Guidelines:
- Keep memory resident on the Pip-Boy to a minimum - avoid global caches, and free anything a menu loads when it closes
- Only write to the SD card when something actually changed
- Verify game engine behavior against the game itself, not just the script extender headers
- Don't commit any of The Wand Company's stock data files, or assets

## Roadmap
- ~~Map syncing~~
- ~~Linux Support~~
- ~~FO3 DLC~~
- ~~Fix undiscovered factions staying hidden on pre-sync data restore~~
- ~~TTW support~~

### Credits

- Author: Aidan's Lab
- Pip-Boy 3000: [The Wand Company](https://www.thewandcompany.com/)
- Script extenders: [xNVSE](https://www.nexusmods.com/newvegas/mods/67883) and [FOSE](https://fose.silverlock.org/) teams
- Helpful Resources: [JIP-LN-NVSE](https://github.com/jazzisparis/JIP-LN-NVSE) and [Command Extender](https://www.nexusmods.com/fallout3/mods/23682)
- Testers: Special thanks to [Theeohn](https://www.youtube.com/channel/UCEPD_e4JH7xFLzdrPGUM_Gg) and Jim D for initial testing, as well as BeanutPudder, Ferehn, and Lore for later testing.
- Special thanks to Nikita and Klaus for initial investigations into TTW support.

## License

See LICENSE file.
