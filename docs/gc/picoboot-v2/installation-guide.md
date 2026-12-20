---
title: Install PicoBoot v2
description: Prepare an SD card or SSD, flash the Pico and check the GameCube's first startup.
---

import PicoBootWiring from '@site/src/components/PicoBootWiring';

:::warning[Soldering experience required]
Installing PicoBoot v2 requires soldering directly to small IC legs and tiny vias on the GameCube motherboard. Do not attempt this installation if you have never soldered components of this scale before—poor soldering can permanently damage your console. Practice on scrap electronics first or ask an experienced installer to do the mod.
:::

This guide shows you how to install PicoBoot v2 and start Swiss from an **SD card** with an SD Gecko or SD2SP2 adapter, or from an **SSD** with an M.2 Loader.

## What you'll need \{#requirements}

**Hardware & storage**

- A [supported Raspberry Pi Pico](./choosing-a-board.md) (official board only)
- A **Schottky diode** rated ≥1 A, ≥20 V (for example `1N5817`, `1N5818`, `1N5819`, `1N5822`, `MBR120`, `SS14` or `SS110`) for `VSYS` power
- A **USB data cable** for flashing the Pico
- An **SD card** with an SD Gecko or SD2SP2 adapter, or an **SSD** with an M.2 Loader, plus a way to connect it to your computer
- A **GameCube controller**

**Soldering & assembly**

- **Soldering iron with a fine tip**
- **Flux** (gel or liquid electronics flux)
- **Solder** (thin electronics solder wire)
- **Insulated wires** (26–28 AWG, cut short—no longer than 10–12 cm / 4–5 in)
- **4.5 mm Gamebit** and **Phillips** screwdrivers to open the console

## Moving from v0.5.x or earlier \{#migration}

A console that starts gekkoboot needs a wiring check before you flash v2. Photograph both ends of each wire and back up your files. Compare the wiring with the [wiring diagram](#wiring), paying particular attention to INT, DI and DO.

**PicoBoot v1 flex cables** don't carry all the signals required by v2. For each missing signal, solder a separate wire between the corresponding pad on the Pico and the matching point on the GameCube motherboard.

Keep your current `/ipl.dol` if you want to start the same app. After the hardware upgrade, recreate your shortcuts in [Settings → Boot](./boot-menu.md). For example, assign `/b.dol` to **Button B** to keep using that file.

## Prepare the SD card or SSD \{#prepare-the-card}

1. Check whether your SD card or SSD already uses FAT32 or exFAT. If it uses another format, back up your files before formatting it as FAT32 or exFAT. Formatting erases all data on the selected volume.
2. Extract the GameCube `.dol` file from a [Swiss release](https://github.com/emukidid/swiss-gc/releases).
3. Copy the `.dol` file to any folder on the SD card or SSD. You can keep its original filename.

PicoBoot v2 still looks for `/ipl.dol` by default, but you no longer have to use that name or put the file at the root of the SD card or SSD. If you save Swiss elsewhere, you can select it later in the [PicoBoot menu](./boot-menu.md#assign-apps-to-controller-buttons).

## Flash the Pico \{#flash}

1. Download the PicoBoot v2 firmware (UF2) for your Pico model from the [latest release page](https://github.com/webhdx/PicoBoot/releases/latest). Keep the Pico disconnected from the GameCube.
2. Hold **BOOTSEL** on the Pico while plugging the USB cable into your computer. Release the button when the new drive appears.
3. Copy the UF2 to **RPI-RP2** (Pico or Pico W) or **RP2350** (Pico 2 or Pico 2 W).
4. The drive disappears as the Pico restarts. Unplug the cable.

The UF2 goes on the Pico. The DOL stays on the SD card or SSD.

## Wiring \{#wiring}

Disconnect the GameCube power supply and the Pico's USB cable before working on the board. The solder points are small. Use flux, a fine-tipped soldering iron and short insulated wires. If you haven't soldered to IC pins before, practice on a spare board first.

<PicoBootWiring />

## First boot

Once the v2 wiring is complete, inspect the joints and insulation before reconnecting power. Refit the heatsink and fan. Leave USB disconnected.

1. Connect a controller and turn on the GameCube **without the SD adapter or SSD connected**. You don't need to hold any buttons.
2. Check that the PicoBoot menu opens and stays on screen. This confirms that the console can start PicoBoot even if your controller takes a few seconds to connect, as some Bluetooth controllers do.
3. Turn off the GameCube, connect your prepared SD card or SSD and turn the console back on.
4. If you saved Swiss as `/ipl.dol`, it should start automatically. If the PicoBoot menu opens instead, go to **Settings → Boot → Default**, press <GCButton name="A" /> and select the Swiss `.dol` file in the file browser. Return to the main menu and choose **Boot Default**.

If the PicoBoot menu opens, your installation is working. On a **Pico W** or **Pico 2 W**, also check that you can [scan for Wi-Fi networks and connect to one](./boot-menu.md#connect-to-wi-fi).

Passing these checks confirms that **PicoBoot is soldered correctly**. If a `.dol` file still won't load despite a [correct file path](./troubleshooting.md#the-picoboot-menu-opens-instead-of-swiss), the likely cause is the adapter, the SD card or SSD, or a compatibility issue between them. Try a different adapter or storage device to narrow down the cause.
