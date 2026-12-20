---
title: Update PicoBoot
description: Download a PicoBoot v2 update from Dolphin Depot, install it from the boot menu or recover your Pico over USB.
---

import Figure from '@site/src/components/Figure';

I recommend downloading updates directly on your GameCube with [Dolphin Depot](https://dolphindepot.org/apps/picoboot). Dolphin Depot saves the update files to your SD card or SSD. You can also [copy the firmware manually](#choose-the-firmware).

If you're upgrading from PicoBoot v1, [check the wiring first](./installation-guide.md#migration).

## Update from the GameCube

1. With your SD card or SSD connected, hold <GCButton name="START" /> as you turn on the GameCube to open the PicoBoot menu.
2. Select **Firmware Update** below **Settings**. PicoBoot automatically detects the update files on your SD card or SSD.
3. Compare **Current version** and **Update version**. Check that **File** matches your board and firmware variant. Press <GCButton name="B" /> to go back if the file is incorrect.

<Figure img={require('/img/picoboot-v2/boot-menu/firmware-update.png')} alt="Firmware Update showing the installed version, detected version and UF2 file on a Pico W." caption="This example shows an older test file. Check that the update is newer than your installed version before continuing." zoom />

4. Press <GCButton name="A" /> to start the update. **Keep the console on until you see Update complete.**
5. Turn the GameCube off, then hold <GCButton name="START" /> as you turn it back on. Check the new version at the top of the menu.

## Choose the firmware

For a manual download, open the [latest PicoBoot release](https://github.com/webhdx/PicoBoot/releases/latest) and choose the UF2 for your exact board. Use **Standard** unless you installed [PicoBoot FullROM](./advanced/rtc-dol-replacement.md) to replace the GameCube's RTC-DOL chip.

| Board | Variant | UF2 file |
| --- | --- | --- |
| Pico 2 W | Standard | `picoboot_v2_pico2w.uf2` |
| Pico 2 | Standard | `picoboot_v2_pico2.uf2` |
| Pico W | Standard | `picoboot_v2_picow.uf2` |
| Pico | Standard | `picoboot_v2_pico.uf2` |
| Pico 2 W | FullROM | `picoboot_v2_fullrom_pico2w.uf2` |
| Pico 2 | FullROM | `picoboot_v2_fullrom_pico2.uf2` |

Create a folder named `picoboot` at the root of your SD card or SSD and copy the UF2 directly into it. Connect the card or SSD to your GameCube and [install the update from the PicoBoot menu](#update-from-the-gamecube).

## Recover over USB

If the update screen offers **Retry**, try that first. An interruption while writing the payload or installing the firmware can prevent the menu from starting.

For recovery, disconnect the Pico from the console wiring before powering it over USB. Follow [Flash the Pico](./installation-guide.md#flash) with the full image for your board. BOOTSEL works independently of the installed firmware.
