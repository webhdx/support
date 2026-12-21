---
title: Boot menu
description: Choose a startup app, assign controller shortcuts and change what happens when an app is missing.
---

import Figure from '@site/src/components/Figure';

Hold <GCButton name="START" /> as you turn on the GameCube. Release it when the PicoBoot menu appears. This works even if you've turned off the startup animation.

To run an app once, highlight **Boot Default** or one of the **Boot** shortcuts and press <GCButton name="A" />. To change what starts next time, open **Settings**. Use <GCButton name="L" /> and <GCButton name="R" /> to switch tabs and <GCButton name="B" /> to go back.

<Figure img={require('/img/picoboot-v2/boot-menu/main.png')} alt="PicoBoot v2 main menu with Settings highlighted below Boot Default." caption="Open Settings to change how your GameCube starts." zoom />

## Assign apps to controller buttons

Choose a default app and assign shortcuts to other apps. For example, you can start Swiss by default and hold <GCButton name="B" /> at power-on to launch Game Boy Interface instead.

<Figure img={require('/img/picoboot-v2/boot-menu/shortcuts.png')} alt="Boot tab with Swiss set as the default app and Button B highlighted but unassigned." caption="Swiss is the default app. Button B is ready for a shortcut." zoom />

1. Open **Settings → Boot**.
2. Highlight **Default**, press <GCButton name="A" /> and choose the Swiss DOL in the file browser.
3. Highlight **Button B** and press <GCButton name="A" />. In the file browser, find and select the Game Boy Interface (GBI) `.dol` file you want to launch.
4. Return to the main menu. Check the paths next to **Boot Default** and **Boot B**.
5. Turn the console off, then turn it on while holding <GCButton name="B" />. Game Boy Interface should start. On the next boot, leave the buttons alone to start Swiss.

Press <GCButton name="X" /> on a binding to clear it. The DOL stays on the card. You can assign <GCButton name="A" />, <GCButton name="B" />, <GCButton name="X" />, <GCButton name="Y" />, <GCButton name="L" />, <GCButton name="R" /> and <GCButton name="Z" />. <GCButton name="START" /> always opens the menu.

## Choose what happens if loading fails

If the shortcut file is missing, PicoBoot tries the default app. If that also fails, **Settings → Boot → Fallback** determines what happens next.

- **Menu** opens PicoBoot so you can choose another file.
- **IPL** starts the original GameCube startup sequence.

<Figure img={require('/img/picoboot-v2/boot-menu/fallback.png')} alt="Fallback set to IPL at the bottom of the Boot tab." caption="Scroll to Fallback at the bottom of the list." zoom />

To start at the PicoBoot menu every time, clear **Default** and choose **Menu**. Your shortcuts still work.

## Change startup sound and colors

Open **Settings → UI**. **Boot Animation** and **Audio** have separate switches. To keep the animation and silence the chime, turn off **Audio** only.

Select **Spotlight Color** for the opening scene or **Accent Color** for menu highlights. Press <GCButton name="A" /> to edit. Change hue with left and right, saturation with up and down. <GCButton name="X" /> restores the default color. Press <GCButton name="A" /> to save or <GCButton name="B" /> to cancel.

<Figure img={require('/img/picoboot-v2/boot-menu/accent-color.png')} alt="The Accent Color picker is set to blue, with the UI tab and selected row highlighted in blue." caption="The menu previews the new blue accent before you save it." zoom />

## Switch individual devices on or off

Under **Settings → Devices**, press <GCButton name="A" /> to toggle a device. PicoBoot stores these switches in its own flash and applies them when the Pico next powers up. Leave them enabled unless you need to isolate a problem or use the console's original [clock or settings memory](./advanced/peripherals.md#sram).

The two [Walrus](./advanced/peripherals.md#walrus) switches work independently. **UART** controls the USB serial port for GameCube applications. **GPIO** gives applications access to GP9 through GP16. Turning off UART leaves the firmware log and USB storage available.

<Figure img={require('/img/picoboot-v2/boot-menu/devices.png')} alt="Devices tab showing switches for RTC, SRAM, UART, WiFi, I2C and GameID." caption="This earlier firmware shows the Devices tab without the GPIO switch." zoom />

## Connect to Wi-Fi

On a **Pico W** or **Pico 2 W**, open **Settings** and press <GCButton name="L" /> from the **Boot** tab to reach **Wi-Fi**. If **Status** already says **Connected**, you're ready to use the network.

1. Highlight **Scan Networks** and press <GCButton name="A" /> to look for nearby 2.4 GHz networks.
2. Select your network with <GCButton name="A" />. PicoBoot fills in **SSID** and **Security** and highlights **Password**.
3. For a secured network, press <GCButton name="A" /> to open the on-screen keyboard. Enter the password and press <GCButton name="START" /> to confirm. Skip this step for an open network.
4. Go back to the **Status** row, select **Connect** with <GCButton name="A" /> and wait for **Connected**.

<Figure img={require('/img/picoboot-v2/boot-menu/wifi.png')} alt="PicoBoot Wi-Fi settings showing Connected in green on the Status row." caption="The network name is hidden in this screenshot." zoom />

PicoBoot remembers the network even when you change SD cards. If you prefer to type the password on a computer, you can also [set up Wi-Fi in `picoboot.ini`](./configuration.md#wifi).
