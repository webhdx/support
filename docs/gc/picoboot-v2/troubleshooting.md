---
title: Troubleshooting
description: Use the screen you see at startup to narrow down wiring, storage, shortcut and update problems.
---

## Power goes out immediately

Disconnect the power supply. Inspect the solder joints for a short between supply and ground, loose wire strands and solder bridges. Check for contact with the metal shielding. Resolve the short before applying power again.

## Power stays on but there is no picture

Power down and remove the SD adapter. Hold <GCButton name="START" /> and try once more. If you see the PicoBoot menu, continue with the storage checks below.

If the screen stays blank, disconnect power and check the connections against the [wiring diagram](./installation-guide.md#wiring). Inspect the DO connection at GP6 and the adjacent pads under magnification. Check that the heatsink or shield hasn't trapped a wire.

If your GameCube still has a working RTC-DOL chip, you can test the original startup without disconnecting the mod. **Hold BOOTSEL on the Pico while turning on the GameCube.** This prevents PicoBoot from running for that power cycle, so the console should start as it did before the installation.

The most common causes of a blank screen are wires that are too long or poor solder joints. Keep the wires as short as possible. Aim for **10–12 cm (4–5 inches)**.

## The GameCube starts normally

Hold <GCButton name="START" /> from before power-on. If that opens PicoBoot, check **Settings → Boot → Fallback**. With **IPL** selected, a missing app can look like a stock boot. Change it to **Menu** while testing.

If <GCButton name="START" /> never opens PicoBoot, check the controller on the original menu, then verify the [firmware image](./update-picoboot.md#choose-the-firmware) and [installation](./installation-guide.md). Seeing gekkoboot means you're still running the older loader.

## The PicoBoot menu opens instead of Swiss

1. Choose **Boot Default**. If the entry is absent, set **Settings → Boot → Default**.
2. Press <GCButton name="A" /> on **Default** and browse for the Swiss DOL. If the device is missing, power off and check the adapter and card. Try one device at a time.
3. If the file appears, select it. Check the resulting path and restart without holding any buttons. A file named `ipl.dol.dol` won't match `/ipl.dol`.

## A shortcut starts the wrong app

PicoBoot tries the default when it can't load a shortcut. Check the button's path and **Source** in **Settings → Boot**. If two devices contain the same filename, [include the device prefix](./configuration.md#where-picoboot-looks-for-files).

If your changes disappear after a restart, check that the active configuration is on writable storage and that another card doesn't supply an earlier copy.

## Wi-Fi won't connect

Check that the board is a W model. If Wi-Fi is disabled, enable it under **Settings → Devices** and power-cycle the Pico. For **Network Not Found**, scan for a 2.4 GHz network. For **Auth Failed**, check both **Security** and **Password** in [Wi-Fi settings](./configuration.md#wifi).

Wi-Fi relies on the **INT wire**. If you still can't connect, unplug the console and check the solder joints at both ends of the wire, from [GP2 on the Pico](./installation-guide.md#wiring) to the INT point on the GameCube motherboard.

## An update failed

See [Update PicoBoot](./update-picoboot.md) for missing files, retries and USB recovery.

## Ask for help

Include the console and Pico models, firmware version, storage adapter, what appears with <GCButton name="START" /> held and clear photos of both ends of each wire. Remove network credentials from any configuration or [log](./advanced/usb.md) you share in the [support Discord](https://click.webhdx.dev/discord).
