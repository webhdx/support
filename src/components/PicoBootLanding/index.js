import React, {useRef} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  IconBrandGithub,
  IconBrandOpenSource,
  IconCpu,
  IconDeviceGamepad2,
  IconPlugConnected,
  IconRefresh,
  IconWifi,
} from '@tabler/icons-react';
import styles from './styles.module.css';

const BOARDS = [
  {id: 'pico', name: 'Pico', chip: 'RP2040', flash: '2 MB', wifi: false},
  {id: 'picow', name: 'Pico W', chip: 'RP2040', flash: '2 MB', wifi: true},
  {id: 'pico2', name: 'Pico 2', chip: 'RP2350', flash: '4 MB', wifi: false},
  {id: 'pico2w', name: 'Pico 2 W', chip: 'RP2350', flash: '4 MB', wifi: true},
];

/* Board photos: Raspberry Pi Ltd documentation, CC BY-SA 4.0. */
function Board({id, name, className}) {
  return (
    <img
      className={clsx(styles.board, className)}
      src={useBaseUrl(`/img/picoboot-v2/pico-boards/${id}.webp`)}
      alt={`Raspberry Pi ${name}`}
      draggable="false"
    />
  );
}

function usePointerTilt() {
  const ref = useRef(null);
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--tilt-x', `${(-y * 10).toFixed(2)}deg`);
    ref.current.style.setProperty('--tilt-y', `${(x * 16).toFixed(2)}deg`);
  };
  const onPointerLeave = () => {
    ref.current.style.removeProperty('--tilt-x');
    ref.current.style.removeProperty('--tilt-y');
  };
  return {ref, onPointerMove, onPointerLeave};
}

export function Hero() {
  const tilt = usePointerTilt();
  return (
    <section className={styles.hero} {...tilt}>
      <div className={styles.heroText}>
        <h1 className={styles.heroTitle}>PicoBoot v2</h1>
        <p className={styles.heroLead}>
          The most advanced and most affordable GameCube mod on the market, with free, open-source firmware
          for the Raspberry Pi Pico. Launch homebrew from an SD card or SSD and play compatible games over Wi-Fi with
          a Pico&nbsp;W&nbsp;or&nbsp;Pico&nbsp;2&nbsp;W.
        </p>
        <div className={styles.heroActions}>
          <Link className={clsx('button button--lg', styles.buttonAccent)} to="/gc/picoboot-v2/installation-guide">
            Install PicoBoot
          </Link>
          <Link className={clsx('button button--lg', styles.buttonGhost)} to="/gc/picoboot-v2/whats-new">
            What's new in v2
          </Link>
          <a
            className={clsx('button button--lg button--icon', styles.buttonGhost)}
            href="https://github.com/webhdx/PicoBoot"
            target="_blank"
            rel="noopener noreferrer">
            <IconBrandGithub stroke={2} size={20} /> GitHub
          </a>
        </div>
      </div>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.composition}>
          <div className={styles.fan}>
            {BOARDS.map((b, i) => (
              <div key={b.id} className={styles.slot} style={{'--i': i}}>
                <div className={styles.drop}>
                  <Board id={b.id} name={b.name} className={styles.fanBoard} />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.heroLogo}>
            <img src={useBaseUrl('/img/picoboot/logo.svg')} alt="" draggable="false" />
          </div>
        </div>
      </div>
      <p className={styles.credit}>
        Board photos: Raspberry Pi Ltd,{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">
          CC BY-SA 4.0
        </a>
      </p>
    </section>
  );
}

const FEATURES = [
  {
    icon: IconDeviceGamepad2,
    title: 'A boot menu of its own',
    text: 'Map apps to controller buttons. Boot from many SD and SSD adapters.',
    to: '/gc/picoboot-v2/boot-menu',
  },
  {
    icon: IconRefresh,
    title: 'Updates from the console',
    text: 'Update PicoBoot right on the console, from the SD card or via the Internet.',
    to: '/gc/picoboot-v2/update-picoboot',
  },
  {
    icon: IconPlugConnected,
    title: 'Plenty of extras',
    text: 'A debug UART over USB, an I2C bridge for add-on hardware, SRAM and RTC emulation, support for RGB LEDs, and more.',
    to: '/gc/picoboot-v2/advanced/peripherals#rtc-dol-peripherals',
  },
  {
    icon: IconCpu,
    title: 'Brings dead consoles back',
    text: 'The only rescue for a console with a broken RTC-DOL chip. PicoBoot fully replicates its behavior and adds more on top.',
    to: '/gc/picoboot-v2/advanced/rtc-dol-replacement',
  },
  {
    icon: IconBrandOpenSource,
    title: 'Free and open source',
    text: 'Open source from day one, and backed by the most dedicated people in the GameCube scene.',
    href: 'https://github.com/webhdx/PicoBoot',
  },
];

export function Features() {
  return (
    <section className={styles.section}>
      <h2>More than a modchip</h2>
      <div className={styles.features}>
        <div className={clsx(styles.feature, styles.featureWifi)}>
          <IconWifi className={styles.featureIcon} size={36} stroke={1.75} />
          <h3>
            <Link className={styles.stretchedLink} to="/gc/picoboot-v2/advanced/peripherals#wifi">
              Wireless connectivity
            </Link>
          </h3>
          <p>
            PicoBoot is the first mod to bring Wi-Fi to the GameCube. It is the cheapest way to get a GameCube online.
          </p>
          <p>
            It is the ideal choice for{' '}
            <a className={styles.inlineLink} href="https://dolphindepot.org" target="_blank" rel="noopener noreferrer">
              Dolphin Depot
            </a>{' '}
            and{' '}
            <a
              className={styles.inlineLink}
              href="https://github.com/emukidid/swiss-gc"
              target="_blank"
              rel="noopener noreferrer">
              Swiss
            </a>
            , and it works in games with online and LAN modes.
          </p>
        </div>
        {FEATURES.map(({icon: Icon, title, text, to, href}) => {
          const body = (
            <>
              <Icon className={styles.featureIcon} size={28} stroke={1.75} />
              <h3>{title}</h3>
              <p>{text}</p>
            </>
          );
          return href ? (
            <a key={title} className={styles.feature} href={href} target="_blank" rel="noopener noreferrer">
              {body}
            </a>
          ) : (
            <Link key={title} className={styles.feature} to={to}>
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function Platform() {
  return (
    <section className={clsx(styles.section, styles.platform)}>
      <h2>A platform for future expansion</h2>
      <p className={styles.sectionLead}>
        PicoBoot is becoming the heart of new hardware and software features for the GameCube. It is fully open, so
        any developer can extend what it does.
      </p>
      <dl className={styles.platformList}>
        <div>
          <dt>For homebrew</dt>
          <dd>Homebrew apps can use Wi-Fi and PicoBoot's other peripherals.</dd>
        </div>
        <div>
          <dt>For devs</dt>
          <dd>
            A great tool for writing your own software. The UART over USB is a cheap way to debug on real hardware.
          </dd>
        </div>
        <div>
          <dt>For hardware mods</dt>
          <dd>
            Add RGB LEDs and OLED or LCD screens. Connect sensors through the I2C bridge or{' '}
            <Link to="/gc/picoboot-v2/whats-new#expand-your-gamecubes-aram-to-32-or-64-mb">
              expand your GameCube's ARAM
            </Link>{' '}
            from 16 MB to 32 or 64 MB with additional memory hardware.
          </dd>
        </div>
        <div>
          <dt>For the future</dt>
          <dd>PicoBoot v2 is far from finished. New features will arrive in upcoming firmware updates.</dd>
        </div>
      </dl>
      <Link to="/gc/picoboot-v2/advanced/peripherals#picoboot-peripherals">See all PicoBoot has to offer</Link>
    </section>
  );
}
