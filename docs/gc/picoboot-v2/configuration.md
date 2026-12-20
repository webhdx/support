---
title: picoboot.ini
description: Set startup paths, controller shortcuts, appearance and network credentials in a text file.
---

PicoBoot reads `picoboot.ini` from the root of your storage device. You can edit it on a computer or use the [boot menu](./boot-menu.md). To check which copy is active, hold <GCButton name="START" /> at power-on and look at **Settings → Boot → Source**.

## A working example

With Swiss saved as `/ipl.dol` and Game Boy Interface saved as `/apps/gbi.dol`, this file starts Swiss unless you hold <GCButton name="B" />.

```ini
[boot]
default = /ipl.dol
B = /apps/gbi.dol
fallback = menu

[ui]
audio = true
stealth = false
spotlight_color = #FFF8EE
accent_color = #D23C82
```

## Where PicoBoot looks for files

PicoBoot uses the first configuration file it finds. It checks these devices in order.

| Prefix | Storage |
| --- | --- |
| `sd:` | SD adapter on Serial Port 2 |
| `ata:` | M.2 Loader |
| `carda:` | SD adapter in memory card slot A |
| `cardb:` | SD adapter in memory card slot B |

If there is no configuration file, PicoBoot tries to create one on the first writable device. You can start with just `/ipl.dol`.

An app path like `/apps/gbi.dol` searches the device holding the configuration first, then the remaining mounted devices. Use `cardb:/apps/gbi.dol` to restrict the search to slot B. This is useful if you keep different versions on two cards. The loader also accepts `cardc:` for `sd:`.

## Startup options

Under `[boot]`, set `default` to a DOL path. The default is `/ipl.dol`. Leave the value empty to skip automatic loading. Add one line per shortcut using `A`, `B`, `X`, `Y`, `L`, `R` or `Z`.

If neither the shortcut nor the default loads, `fallback = menu` opens PicoBoot. Set `fallback = ipl` to continue to the GameCube's own startup sequence.

## Appearance

The example shows the defaults for `[ui]`. Set `audio = false` to mute sound or `stealth = true` to skip the animation. Both colors take six hexadecimal digits after `#`. The spotlight lights the animated board, while the accent marks selections in the menu.

## Wi-Fi \{#wifi}

On a Pico W or Pico 2 W, hold <GCButton name="START" /> and open **Settings → Wi-Fi**. Choose **Scan**, select your 2.4 GHz network with <GCButton name="A" /> and enter its password. Select **Connect** on the status row when prompted. Wait for **Connected**.

You can also supply credentials in the file.

```ini
[wifi]
ssid = MyNetwork
password = replace-this
auth = wpa2-mixed
```

Use the security mode configured on the access point. Accepted values are `open`, `wpa-tkip`, `wpa2-aes`, `wpa2-mixed`, `wpa3-sae` and `wpa3-wpa2`.

PicoBoot saves the network on the Pico. After an accepted connection request, the boot menu tries to clear the three Wi-Fi fields in the file. A blank `ssid` keeps the saved network. After setup, check the file and remove any remaining credentials before sharing it. Anyone with the card can read a password left in the file.
