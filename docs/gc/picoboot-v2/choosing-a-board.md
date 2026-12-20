---
title: Choosing a board
sidebar_label: Choose your hardware
description: "Which Raspberry Pi Pico board to use for PicoBoot v2: Pico, Pico W, Pico 2 or Pico 2 W, and which features each one supports."
---

import BoardComparison from '@site/src/components/PicoBootBoards';

# Choosing a board

PicoBoot v2 runs on all four official Raspberry Pi Pico boards. Most features are compatible with all of them. The boards differ in Wi-Fi and in available flash size.

If you're buying a board, I recommend the **Pico 2 W**. With built-in Wi-Fi and 4 MB of flash, it supports the widest range of PicoBoot features today and gives you the most room for future updates. Some future features may be impossible to implement on the original **Pico** and **Pico W**.

<BoardComparison />

:::warning[Official Raspberry Pi boards only]
PicoBoot supports only the official boards made by Raspberry Pi. Clones (for example purple RP2040 boards, YD-RP2040 or boards with USB-C) are not supported, for these reasons:

- There are a huge number of different clone boards, and every firmware change would have to be tested on each of them. That takes more time than a free project can give.
- Clones use different flash chips, voltage regulators and pinouts.
- PicoBoot overclocks the chip to keep up with the console. Not every board stays stable at those speeds.

PicoBoot may not boot on a clone, or may fail at random. Support for some third-party boards may come in the future.
:::
