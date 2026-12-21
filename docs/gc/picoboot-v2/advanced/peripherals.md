---
title: Peripherals
description: How PicoBoot handles the original GameCube RTC-DOL peripherals and exposes additional features to homebrew over EXI.
---

PicoBoot gives the GameCube access to hardware on the Raspberry Pi Pico through the console's EXI bus. It emulates the peripherals in Nintendo's RTC-DOL chip and adds its own, so GameCube software can use features such as Wi-Fi on a Pico W or Pico 2 W and control external hardware over I²C.

I plan to add more peripherals over time. With add-on hardware, the GameCube can already read sensors or control an HDMI transmitter through PicoBoot.

## RTC-DOL peripherals

The GameCube selects **EXI channel 0, device 1** to access RTC-DOL. In a standard installation the original chip remains connected. PicoBoot can leave the data line undriven so the chip answers, or supply a response of its own.

### ROM shadowing

At startup, PicoBoot substitutes its own boot code for selected reads from the GameCube's IPL ROM. This lets the console run PicoBoot's second-stage loader (BS2) while still reading data such as fonts from the original ROM.

A loader can temporarily disable ROM shadowing through [Legacy config](#legacy-config) to read the original startup code. Re-enable it before a reset if the next boot should return to PicoBoot.

### ROM

Only **Pico 2** and **Pico 2 W** have enough flash to store the entire 2 MiB IPL ROM image. [PicoBoot FullROM](./rtc-dol-replacement.md) uses this image to emulate the complete RTC-DOL chip when the original chip has failed or been removed.

### SRAM

PicoBoot emulates the RTC-DOL's settings memory using the same commands as the original chip. It stores settings such as language and video preferences in flash, so they survive a dead battery.

PicoBoot alternates between two copies of the SRAM data. If a save is interrupted, the previous complete copy remains available.

### RTC

PicoBoot emulates the real-time clock (RTC) using the same commands as the original RTC-DOL chip. The GameCube's coin cell battery doesn't power the emulated clock, so it loses the time whenever PicoBoot restarts.

I recommend using Swiss to synchronize the clock over the internet at startup.

## Walrus

PicoBoot emulates **Walrus**, the serial board in Nintendo's GameCube development kits. It shares EXI channel 0, device 1 with RTC-DOL. You can switch **UART** and **GPIO** on or off independently in the [boot menu](../boot-menu.md#switch-individual-devices-on-or-off).

### UART

The UART sends debug messages from the GameCube to the [PicoBoot IPL UART serial port](./usb.md#send-and-receive-data-over-uart) over USB and passes data from your terminal back to the console. libogc2 supports the IPL UART directly.

Walrus has 32-byte transmit and receive FIFOs. Applications can poll the UART or enable interrupts when the transmit FIFO empties, the receive FIFO fills or reception times out. UART interrupts share the Serial Port 2 INT line with Wi-Fi.

### GPIO

GameCube applications can read buttons or control external hardware through eight pins on the Pico. **Walrus pins 0 through 7 map to GP9 through GP16** in order. All eight start as inputs with pull-ups.

For example, connect a button between **GP9** and **GND**. With the default pin direction, the input reads low while the button is pressed. This [libpicoboot](../libpicoboot/api/gpio.md) example returns a separate status so a failed read can't be mistaken for a button press.

```c
#include <picoboot/gpio.h>

picoboot_status_t read_button(bool *pressed) {
    bool high;
    picoboot_status_t status = picoboot_gpio_get(0, &high);
    if (status == PICOBOOT_OK) {
        *pressed = !high;
    }
    return status;
}
```

Use `picoboot_gpio_put()` to set one pin or `picoboot_gpio_write()` to set all eight levels. Set the initial level **before** switching a pin to output to avoid a brief pulse. In the mask passed to `picoboot_gpio_set_direction()`, each set bit selects an output. For example, `0x02` makes GP10 the only output. `picoboot_gpio_read()` returns the actual levels on all eight pins.

## PicoBoot peripherals

For libogc2 applications, use **libpicoboot** from the `libpicoboot/` directory in the [PicoBoot repository](https://github.com/webhdx/PicoBoot). You can also install `libogc2-libpicoboot-git` from [webhdx-devkitpro](https://github.com/webhdx/pacman-packages). Include `<picoboot.h>` and link with `-lpicoboot`.

The [API reference](../libpicoboot/api/index.md) is generated from the public headers. The EXI commands below can change between firmware versions. The firmware and library share the protocol definitions in `include/proto/`.

| Interface | Read command | Write command | Data |
| --- | --- | --- | --- |
| Info | `0x40000100` | — | 64 bytes |
| Settings | `0x40040000` | `0xC0040000` | 128 bytes |
| Legacy config | — | `0xC0000000` | 4 bytes |
| Wi-Fi | `0x40010000` | `0xC0010000` | Framed |
| I²C | `0x40020000` | `0xC0020000` | Framed |
| GameID | `0x40030000` | `0xC0030000` | 96 bytes |
| Flash | `0x41000000 + N` | `0xC1000000 + N` | Offset in bytes |

### Info

libpicoboot checks for the device before accessing it. To decide which controls to show in your application, you can also query PicoBoot directly. For example, this check only offers Wi-Fi on compatible firmware with Wi-Fi enabled.

```c
#include <picoboot/info.h>

bool wifi_available(void) {
    picoboot_info_t info;
    return picoboot_info_get(&info) == PICOBOOT_OK &&
           picoboot_is_compatible(&info) &&
           (info.enabled & PICOBOOT_DEVICE_WIFI) != 0;
}
```

The `devices` mask lists what the firmware supports. The `enabled` mask shows what is active now. Check `PICOBOOT_DEVICE_UART` and `PICOBOOT_DEVICE_GPIO` separately. Older firmware may support UART alone.

### Settings

PicoBoot stores which peripherals to disable at startup, along with the saved Wi-Fi network’s name (SSID), security mode and password. To change one switch, read the current settings with `picoboot_settings_get()`, update `disabled_devices` and save with `picoboot_settings_set()`. This saves the entire settings block. Device changes take effect the next time the Pico powers up.

### Legacy config

I implemented this block for compatibility with existing applications that use the **Qoob Pro** commands to control ROM shadowing. Those applications can use the same commands with PicoBoot without any changes.

Write `0x06000000` to expose the underlying IPL ROM. Write `0x01000000` to re-enable ROM shadowing. To check whether ROM shadowing is active, test the `PICOBOOT_DEVICE_ROM` bit in the `enabled` field of `picoboot_info_t`. This switch resets at cold boot and leaves the other peripherals running.

### GameID

GameID lets a loader such as Swiss tell PicoBoot which game is running. PicoBoot can use that information to control accessories connected to it. For example, an LED strip could automatically change colors to match the theme of each game you launch.

The GameID command is compatible with the one used by MemCard PRO and FlipperMCE.

### Flash

The Flash peripheral manages PicoBoot's flash memory. The boot menu uses it to install firmware updates. Applications can read the firmware and boot payload with `picoboot_flash_read()` from `<picoboot/flash.h>`.

I don't recommend writing your own firmware updater. Always use **Firmware Update** in the PicoBoot boot menu.

### I2C

PicoBoot bridges the GameCube's EXI bus and I²C devices connected to the Pico. GameCube applications can scan for devices and read and write their registers.

This lets you expand the console with hardware such as sensors or an inexpensive HDMI module. For example, if the module uses an **ADV7513** HDMI transmitter, Swiss can control the transmitter through PicoBoot by changing its configuration registers.

### Wi-Fi \{#wifi}

PicoBoot gives the GameCube access to the **CYW43** Wi-Fi module on the **Pico W** and **Pico 2 W**. The console can send and receive raw Ethernet frames over Wi-Fi.

The [PicoBoot boot menu](../boot-menu.md#connect-to-wi-fi) handles network setup and connects to the access point. Homebrew applications can use the PicoBoot network driver in libogc2's lwIP stack without implementing Wi-Fi scanning or authentication themselves.

:::warning[Serial Port 2 compatibility]
PicoBoot Wi-Fi can conflict with other Serial Port 2 devices that use the same INT line, including USB Dolphin and ETH2GC.
:::
