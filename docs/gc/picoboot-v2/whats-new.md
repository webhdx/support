---
title: What's new in PicoBoot v2
description: Discover Wi-Fi for GameCube multiplayer and homebrew, a new boot menu and updates you can install without opening the console.
---

import Figure from '@site/src/components/Figure';
import styles from '@site/src/components/Figure/styles.module.css';

I rewrote the entire firmware from the ground up for PicoBoot v2.

The original PicoBoot relied on the GameCube starting up the same way every time. It knew exactly when to step in and inject a custom boot application, but it couldn't tell what the console was asking for.

PicoBoot v2 receives and processes commands from the GameCube. When the console reads from the original boot ROM, PicoBoot can tell exactly which data it wants and substitute its own boot code for selected parts of the ROM without modifying the chip. This also lets me give the GameCube access to peripherals that the original RTC-DOL chip doesn't support, such as the Wi-Fi module on the Pico W and Pico 2 W.

## Wi-Fi for online games, LAN parties and homebrew

**PicoBoot v2 is the first GameCube mod designed to let you play online and LAN games over Wi-Fi.** Until now, playing these games required a wired Ethernet adapter.

With a **Pico W** or **Pico 2 W**, you can [join your Wi-Fi network](./configuration.md#wifi) from the boot menu. PicoBoot remembers your network even when you swap SD cards.

Swiss supports PicoBoot Wi-Fi for both LAN and online multiplayer.

- **LAN play** — connect GameCubes on the same local network for *Mario Kart: Double Dash!!*, *Kirby Air Ride* or *1080° Avalanche*.
- **Online play** — team up with other players over the internet in *Phantasy Star Online Episode I & II* on a compatible server.

Homebrew apps can use the same connection. With [Dolphin Depot](https://dolphindepot.org), you'll be able to browse and download homebrew directly on your GameCube.

<Figure img={require('/img/picoboot-v2/boot-menu/wifi-scan.png')} alt="PicoBoot lists six nearby Wi-Fi networks with signal strength and security type. Network names are partially hidden." zoom />

## A new 3D startup animation and an interactive PicoBoot menu

Turn on your GameCube and watch a 3D model of your Pico bounce into view. Hold <GCButton name="START" /> at power-on to open the [PicoBoot menu](./boot-menu.md). You can change the lighting and menu colors, mute the startup sound or skip the animation entirely.

<div className={`${styles.figureContainer} zoom`} style={{ maxWidth: 640 }}>
  <a href="/img/picoboot-v2/boot-menu/intro.gif" target="_blank" rel="noopener noreferrer">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet="/img/picoboot-v2/boot-menu/intro.png" />
      <img className={styles.image} src="/img/picoboot-v2/boot-menu/intro.gif" width="640" height="480" alt="A Pico W bounces into view beneath the PicoBoot logo during startup." />
    </picture>
  </a>
</div>

Pick an app to launch by default and assign others to buttons on your controller. For example, you can have Swiss start automatically and hold <GCButton name="B" /> at power-on to launch Game Boy Interface instead.

You can launch apps from any of these devices:

- SD cards with an **SD Gecko** or **SD2SP2** adapter
- **MemCard PRO** and **FlipperMCE**
- SSDs connected through an **M.2 Loader**
- **USB Dolphin**

From the same menu, you can [update the firmware](./update-picoboot.md), turn individual PicoBoot features on or off and, on a Pico W or Pico 2 W, [scan for nearby Wi-Fi networks and connect](./configuration.md#wifi).

Set **Fallback** to **IPL** in the PicoBoot menu to start the original GameCube boot sequence if no default app is set or the default app fails to load. To keep the original GameCube startup animation and choose games from the native System Menu, turn off **Boot Animation** in PicoBoot and set [cubiboot](https://dolphindepot.org/apps/cubiboot-new-ui) as your default app.

## Update PicoBoot without opening the case

With PicoBoot v2, you can install updates from your SD card or SSD by selecting [Firmware Update](./update-picoboot.md) in the boot menu.

Future PicoBoot updates will be available online through [Dolphin Depot](https://dolphindepot.org/apps/picoboot). You'll be able to download them directly to your GameCube and install them without using a computer.

## Use your GameCube without a coin cell battery

With PicoBoot v2 and Swiss, you can use your GameCube without a coin cell battery. PicoBoot stores your console settings (SRAM) in its own memory, so it remembers preferences like your language and video settings even when you unplug the console.

When Swiss connects to the internet, it can automatically set the date and time using a network time server (NTP). The clock stops when you turn the console off, but Swiss can set it again the next time you go online.

## Full RTC-DOL Replacement

A failed RTC-DOL chip can prevent your GameCube from starting. New replacement chips aren't available, but you can now repair the console without taking a chip from another GameCube.

With [PicoBoot FullROM](./advanced/rtc-dol-replacement.md), a **Pico 2** or **Pico 2 W** takes over all of the chip's functions. The included open-source ROM boots straight into Swiss. To restore the original startup animation and System Menu, you can use your own GameCube IPL dump.

## A shared foundation for GameCube mods

PicoBoot v2 is the first step in an ecosystem of GameCube mods I'm building around it. Each new accessory can use the Pico already inside your console to communicate with GameCube software.

For example, the [I²C bridge](./advanced/peripherals.md#i2c) in v2 already lets Swiss control an HDMI transmitter. I plan to use that feature to build the most affordable GameCube HDMI adapter on the market.

PicoBoot also emulates [Walrus](./advanced/peripherals.md#walrus), the serial board in Nintendo’s GameCube development kits. You can debug homebrew over USB and use eight GPIO pins to connect buttons or control accessories from your application.

If you build your own mods, you can use [GameID](./advanced/peripherals.md#gameid) to make accessories respond to the game you're playing. An LED strip could change colors to match the game, or a small LCD or OLED screen could show its title.

## Expand your GameCube's ARAM to 32 or 64 MB

The GameCube comes with **16 MB of auxiliary memory (ARAM)**. The first stage of the original boot code (BS1) configures this memory at startup. That configuration prevented the console from using a larger chip on the motherboard.

PicoBoot v2 can patch BS1 as the console reads it or replace it entirely. This lets the GameCube recognize the extra memory after a hardware upgrade.

I'll publish a guide soon showing how to double the onboard ARAM to **32 MB**. You can add another **32 MB** by connecting an external memory chip to the Hi Speed Port on the bottom of the console, bringing the total to **64 MB**.

## Already have PicoBoot v1?

You can keep your official Pico board, SD card and apps. **Moving to v2 requires opening the console to update the wiring.** [Check what needs to change](./installation-guide.md#migration) before installing the new firmware.
