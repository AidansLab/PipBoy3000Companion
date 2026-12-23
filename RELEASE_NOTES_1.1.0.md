# Pip-Boy 3000 Companion 1.1.0

This release adds live map tracking, Tale of Two Wastelands support, Fallout 3 DLC support, and a Linux version of the companion app.

> **⚠ Update everything together.** The app and game plugin now talk to each other in a new way, so 1.1.0 of one will not work with an older version of the other.
> 1. Replace the companion app.
> 2. Install the new plugin for your game.
> 3. Connect your Pip-Boy and click **Install Companion Menus & Boot Patch**. The first install takes longer than usual because it also copies the new map files to the Pip-Boy. Keep it plugged in until it reboots.

## New
- **Live World Map.** Open the World Map on your Pip-Boy to see where you are and which way you're facing. The map follows you as you move and switches when you enter another area, including DLC areas. The marker only updates while you're outdoors.
- **Corrected maps** for Fallout 3 and New Vegas, with location icons moved to better match the games.
- **Tale of Two Wastelands.** Items, perks and maps from both games now work in New Vegas mode. On the ITEMS screens, armor alternates between DT and DR when you stop scrolling.
- **Linux.** The companion app is now available as an AppImage, with the game running through Wine/Proton. See the [Linux section of the README](https://github.com/AidansLab/PipBoy3000Companion#linux) for the one-time USB setup.
- **Pip-Boy firmware 1.2.0** is supported, including the Zeta Invaders high score on the General stats screen in Fallout 3 mode.

## Improved
- In New Vegas, armor DT now comes from the game, so it reflects condition, and your total DT includes perks.
- The companion menus use less of the Pip-Boy's memory.

## Fixed
- Fallout 3 DLC items now sync correctly.
- Items the games store under more than one ID now sync as one item. This includes Operation: Anchorage simulation gear, the Neural Interface Suit, head wraps and Merc outfits.
- Restoring pre-sync data no longer leaves undiscovered factions hidden.
- Sound effects volume no longer shows as full when it is set to 0.
- Installing the companion firmware is more reliable when the Pip-Boy's internal storage is nearly full.
- The app now always closes fully, and opening it twice brings up the window that's already open.

## Known issues
- Linux support is new. One tester has seen New Vegas/TTW stop responding during the first sync. If this happens to you, please [open an issue](https://github.com/AidansLab/PipBoy3000Companion/issues) and include the app log.
- With TTW, restored cut items and custom items don't appear on the Pip-Boy. Don't put mods that add items in load order slots 40–45.
- YUP still causes problems because it changes the IDs of some vanilla items.

## Downloads
| File | For |
|---|---|
| `Pip-Boy_Sync.exe` | Companion app, Windows |
| `Pip-Boy_Sync.AppImage` | Companion app, Linux |
| `Pip-Boy_Sync_NV_by_Aidans_Lab.zip` | Plugin for New Vegas and TTW |
| `Pip-Boy_Sync_F3_by_Aidans_Lab.zip` | Plugin for Fallout 3 |
