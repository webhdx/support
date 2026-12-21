---
title: USB diagnostics
description: Read PicoBoot logs, debug GameCube applications over USB and use BOOTSEL for firmware recovery.
---

Connect PicoBoot to your computer over USB. With **UART** enabled (the default), your computer detects **two serial ports and one USB mass storage device**.

| USB interface | What it's for |
| --- | --- |
| **PicoBoot Log** | Read diagnostic messages from the PicoBoot firmware. |
| **PicoBoot IPL UART** | Read debug messages from a GameCube application and send data back to it. |
| **Virtual Mass Storage** | Access PicoBoot settings and dumps of the installed firmware and boot payload. |

To flash a UF2 image over USB, you need the Pico's built-in **BOOTSEL** mode. Entering this mode requires a hardware reset with **BOOTSEL** held down.

## Capture a firmware log

1. Start PicoBoot without pressing **BOOTSEL**. USB starts after the console has read the boot payload or after about two seconds on USB power alone.
2. Find the available serial ports in Device Manager on Windows, under `/dev/cu.usbmodem*` on macOS or `/dev/ttyACM*` on Linux.
3. Open **PicoBoot Log** in a serial terminal. On Linux, look for the path ending in `-if02` (or `-if00` with UART disabled) under `/dev/serial/by-id/`. For example, if it maps to `ttyACM1`, run `picocom /dev/ttyACM1`.
4. Save the lines around the failure. Include the action that triggered it and redact any private network details.

The firmware queues recent messages before you open the log. If you need a fresh startup trace, remove all power from the Pico between tests. Cycling only the GameCube leaves a USB-powered Pico running.

## Send and receive data over UART

**PicoBoot IPL UART** lets you debug homebrew on a real GameCube without buying a separate debug adapter such as a USB Gecko.

If only **PicoBoot Log** appears, enable **UART** under [Settings → Devices](../boot-menu.md#switch-individual-devices-on-or-off). Disconnect USB and turn off the console so the Pico loses power, then reconnect it. You can leave **GPIO** off.

Open the port in a serial terminal on your computer before launching your application. The terminal displays messages the application writes to the [IPL UART](./peripherals.md#uart). If the application freezes, the last message can help you pinpoint where it stopped.

If your application reads from the UART, you can send it data from the same terminal. For example, you could add a command to your application that prints the current game state whenever you type `status`.

## USB storage and firmware recovery

In normal operation, use **Virtual Mass Storage** to inspect your settings or copy the firmware and boot payload dumps to your computer.

For [USB recovery](../update-picoboot.md#recover-over-usb), start with the Pico powered off. Hold **BOOTSEL** while connecting the USB cable, then release it when the bootloader drive appears. Copy the UF2 image to **RPI-RP2** (Pico or Pico W) or **RP2350** (Pico 2 or Pico 2 W).
