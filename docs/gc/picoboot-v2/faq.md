---
title: Frequently asked questions
description: Answers about game loading, SD cards, wireless support and the GameCube battery.
---

## Is PicoBoot better than FlippyDrive, PicoLoader, GC Loader or CubeODE?

FlippyDrive, PicoLoader, GC Loader and CubeODE are all excellent optical drive emulators (ODEs). If you want to play games from an SD card, any of them is a great choice.

For the **ultimate GameCube**, though, I'd pick PicoBoot. I think it has the edge in features, openness and community support. It also costs less. Pair it with Swiss and an SD2SP2 v2.0 adapter and you get excellent game compatibility at a fraction of the price of an ODE.

With a Pico W or Pico 2 W, you can play compatible games over Wi-Fi. PicoBoot also makes it possible to expand the console's ARAM. And because the [firmware is open source](https://github.com/webhdx/PicoBoot), anyone can build on it, share improvements and help other modders. That's what makes it such a good platform for future upgrades.

## Does PicoBoot run games directly?

No. PicoBoot launches an application from a storage device such as an SD card or SSD. To browse and play games, use a game loader such as [Swiss](https://github.com/emukidid/swiss-gc) or [cubiboot](https://dolphindepot.org/apps/cubiboot-new-ui).

## Will PicoBoot fix a dead clock battery?

You can use your GameCube without a battery. PicoBoot emulates both the console's [settings memory (SRAM)](./advanced/peripherals.md#sram) and its [real-time clock (RTC)](./advanced/peripherals.md#rtc).

Your settings survive a power cycle, but the clock resets when PicoBoot loses power. I recommend enabling **NTP time synchronization** in Swiss so it can set the date and time automatically over the internet at startup.

[Compare all five GameCube mods side by side](./comparison.md).

## Is PicoBoot better than XenoGC?

XenoGC patches the DVD drive, so you need a boot disc to launch Swiss. PicoBoot starts [Swiss](https://github.com/emukidid/swiss-gc) directly from an SD card or SSD when you turn on the console.

There's no need to install XenoGC alongside PicoBoot. Swiss already lets you play burned discs and original discs from any region. If you already have XenoGC installed, you can leave it in place.

## Why call it PicoBoot v2 if the previous firmware was v0.5.0?

I released the 0.x firmware as experimental builds. I wanted to add more features and make sure PicoBoot was stable before officially releasing v1, but I never found the time.

Over the years, people came to treat the original PicoBoot as a stable release. I think most users would probably call it v1 by now, even though I never officially released a version with that number.

That's why I went straight to **PicoBoot v2**. It makes it easier to tell the two generations apart and avoids the confusion of calling the new one v1.

## I appreciate your work. Can I support you in any way?

PicoBoot is free for everyone. Developing it and my other projects takes up a huge part of my free time. If you'd like to support my work, you can sponsor me on [GitHub Sponsors](https://github.com/sponsors/webhdx) or buy me a coffee on [Ko-fi](https://ko-fi.com/webhdx).

Your contributions help me keep improving my existing projects and fund new ones that push the limits of what the GameCube can do. Thank you!
