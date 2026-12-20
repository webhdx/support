---
title: RTC-DOL replacement
description: Repair a GameCube with a failed RTC-DOL chip using PicoBoot FullROM, without taking parts from a donor console.
---

**PicoBoot FullROM** is a variant of PicoBoot that can bring a GameCube back to life when a failed RTC-DOL chip prevents it from starting.

The RTC-DOL does more than keep time. Its boot ROM contains the first instructions the GameCube runs at power-on, all the code for the GameCube System Menu and the fonts many games and applications use to display text. If the console can't read those startup instructions, it can't boot.

Nintendo's proprietary RTC-DOL chip is unavailable as a new replacement part. Replacing it normally means taking a working chip from a donor motherboard. **To my knowledge, PicoBoot FullROM is the only way to repair the original motherboard without another RTC-DOL chip.**

FullROM uses a **Pico 2** or **Pico 2 W** with 4 MiB of flash to supply the entire boot ROM and emulate the clock and settings memory.

## What's included in FullROM?

PicoBoot FullROM comes with an open-source flash image by default. You can boot the console without having to dump an original GameCube ROM.

The image contains three components.

- **BS1 by Extrems** initializes the GameCube hardware when you turn on the console.
- **[Swiss](https://github.com/emukidid/swiss-gc)** lets you browse and launch games and homebrew.
- **[M PLUS Rounded 1c](https://fonts.google.com/specimen/M+PLUS+Rounded+1c)** provides the font for on-screen text.

:::note[What happens to the original GameCube menu?]
Licensing restrictions prevent me from distributing Nintendo's original GameCube boot ROM (IPL). That's why **the default FullROM image doesn't include the original system menu.** You won't see the original GameCube startup animation or be able to open the system menu to copy, move or delete saves on your memory cards.
:::

If you want the original startup animation and menu back, I recommend one of two options.

- Use the **online IPL converter** (link coming soon) to convert your own `ipl.bin` to a FullROM UF2, then flash it to the Pico. The menu will be available even without an SD card.
- **Load the menu from an SD card.** [cubiboot](https://dolphindepot.org/apps/cubiboot-new-ui) adds a graphical game browser to the original GameCube menu so you can browse your collection and launch games directly from ISO files. It loads the original menu from `ipl.bin` on your SD card, so you can keep the open-source image on the Pico.

:::warning[Limitations]
Without a working RTC-DOL chip, the GameCube's battery can't keep the real-time clock (RTC) running while the console is off. To set the date and time automatically at startup, let Swiss sync with an internet time server (NTP). Connect through [PicoBoot Wi-Fi](../configuration.md#wifi) on a Pico 2 W or use an Ethernet adapter with either board.
:::
