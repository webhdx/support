import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {IconCheck, IconCpu, IconDatabase, IconWifi, IconX} from '@tabler/icons-react';
import styles from './styles.module.css';

const BOARDS = [
  {
    id: 'pico2w',
    name: 'Pico 2 W',
    chip: 'RP2350',
    flash: '4 MB',
    wifi: true,
    recommended: true,
  },
  {id: 'pico2', name: 'Pico 2', chip: 'RP2350', flash: '4 MB', wifi: false},
  {id: 'picow', name: 'Pico W', chip: 'RP2040', flash: '2 MB', wifi: true},
  {
    id: 'pico',
    name: 'Pico',
    chip: 'RP2040',
    flash: '2 MB',
    wifi: false,
    cheapest: true,
  },
];

const FEATURES = [
  {label: 'Animated boot intro and menu', on: () => true},
  {label: 'Firmware updates from the console', on: () => true},
  {label: 'Peripherals: SRAM, RTC, UART, I2C', on: () => true},
  {label: 'Wi-Fi', on: (b) => b.wifi},
  {label: 'RTC-DOL replacement', on: (b) => b.flash === '4 MB'},
];

function BoardCard({board}) {
  return (
    <article className={clsx(styles.card, board.recommended && styles.cardRecommended)}>
      <div className={styles.photo}>
        <img
          src={useBaseUrl(`/img/picoboot-v2/pico-boards/${board.id}.webp`)}
          alt={`Raspberry Pi ${board.name}`}
          loading="lazy"
          draggable="false"
        />
        {board.recommended && <span className="badge badge--success">Recommended</span>}
        {board.cheapest && <span className="badge badge--secondary">Cheapest</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>
          {board.name}
        </h3>
        <ul className={styles.specs} aria-label="Specifications">
          <li>
            <IconCpu size={14} stroke={2} aria-hidden="true" /> {board.chip}
          </li>
          <li>
            <IconDatabase size={14} stroke={2} aria-hidden="true" /> {board.flash} flash
          </li>
          {board.wifi && (
            <li>
              <IconWifi size={14} stroke={2} aria-hidden="true" /> Wi-Fi
            </li>
          )}
        </ul>
        <ul className={styles.features}>
          {FEATURES.map((f) => {
            const on = f.on(board);
            return (
              <li key={f.label} className={clsx(!on && styles.off)}>
                {on ? <IconCheck size={16} stroke={2.5} /> : <IconX size={16} stroke={2} />}
                <span>
                  {f.label}
                  {!on && <span className={styles.srOnly}> (not on this board)</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export default function BoardComparison() {
  return (
    <div className={styles.grid}>
      {BOARDS.map((b) => (
        <BoardCard key={b.id} board={b} />
      ))}
    </div>
  );
}
