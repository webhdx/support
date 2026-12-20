import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {IconRuler2} from '@tabler/icons-react';
import styles from './styles.module.css';

const PICO_W = 195;
const PICO_H = 485;

export default function PicoPanel({
  signals,
  omittedSignals = [],
  signalSideMap,
  hasMultipleSides,
  activeSignalId,
  wireLengthNote,
  onHoverSignal,
  onSelectSignal,
}) {
  const picoImg = useBaseUrl('/img/picoboot-v2/pico-boards/pico2w.webp');
  const visibleSignals = signals.filter((s) => !omittedSignals.includes(s.id));

  return (
    <aside className={styles.picoPanel} aria-label="Raspberry Pi Pico pinout">
      <div className={styles.picoHeader}>
        <span className={styles.picoTitle}>Raspberry Pi Pico</span>
        <span className={styles.picoSub}>All official Pico / Pico 2 models</span>
      </div>

      <div className={styles.picoSvgWrap}>
        <svg
          viewBox="-56 0 310 485"
          className={styles.picoSvg}
          role="img"
          aria-label="Raspberry Pi Pico 2 W wiring pinout"
        >
          <image
            href={picoImg}
            x="0"
            y="0"
            width={PICO_W}
            height={PICO_H}
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Subtle reference numbers for top unused pins to make counting effortless */}
          {[
            {num: '1', x: -10, y: 43, anchor: 'end'},
            {num: '2', x: -10, y: 65, anchor: 'end'},
            {num: '3', x: -10, y: 87, anchor: 'end'},
            {num: '40', x: PICO_W + 10, y: 43, anchor: 'start'},
          ].map((ref) => (
            <text
              key={ref.num}
              x={ref.x}
              y={ref.y + 0.5}
              textAnchor={ref.anchor}
              dominantBaseline="central"
              className={styles.picoRefPin}
            >
              {ref.num}
            </text>
          ))}

          {visibleSignals.map((sig) => {
            const isLeft = sig.picoSide === 'left';
            const isActive = activeSignalId === sig.id;
            const isDimmed = Boolean(activeSignalId && !isActive);
            const {x, y} = sig.picoPos;
            const sideTag = signalSideMap[sig.id];

            const isVsys = sig.id === 'vsys';
            const pillW = isLeft ? 48 : 50;
            const pillH = 20;
            const pillX = isLeft ? -54 : PICO_W + 4;
            const lineX1 = isLeft ? pillX + pillW : x + 7;
            const lineX2 = isLeft ? x - 7 : pillX;

            return (
              <g
                key={sig.id}
                className={clsx(
                  styles.picoPinGroup,
                  isActive && styles.picoPinActive,
                  isDimmed && styles.picoPinDimmed,
                )}
                onMouseEnter={() => onHoverSignal(sig.id)}
                onMouseLeave={() => onHoverSignal(null)}
                onFocus={() => onHoverSignal(sig.id)}
                onBlur={() => onHoverSignal(null)}
                onClick={() => onSelectSignal(sig.id)}
                role="button"
                tabIndex={0}
                aria-label={`${sig.label} (Pin ${sig.picoPin}, ${sig.signal})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSignal(sig.id);
                  }
                }}
              >
                {/* Connector leader line */}
                <line
                  x1={lineX1}
                  y1={y}
                  x2={lineX2}
                  y2={y}
                  stroke={sig.color}
                  strokeWidth={isActive ? 4 : 3}
                  strokeLinecap="round"
                />

                {/* High-visibility pad ring on Pico */}
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="none"
                    stroke={sig.color}
                    strokeWidth="2.8"
                    opacity="0.6"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r="7.2"
                  fill={sig.color}
                  stroke="#ffffff"
                  strokeWidth="2.2"
                />
                <circle cx={x} cy={y} r="2.2" fill="#ffffff" />

                {/* Label pill */}
                <rect
                  x={pillX}
                  y={y - pillH / 2}
                  width={pillW}
                  height={pillH}
                  rx="8"
                  fill={sig.color}
                  stroke={isActive ? '#ffffff' : sig.id === 'gnd' ? 'rgba(255,255,255,0.35)' : 'none'}
                  strokeWidth={isActive ? 2 : 1.1}
                />
                <text
                  x={pillX + pillW / 2}
                  y={y + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={sig.textColor}
                  fontSize={isVsys ? '11.5' : '12'}
                  fontWeight="800"
                  fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                >
                  {sig.label}
                </text>

                {/* Tiny inline diode cue below VSYS pill */}
                {isVsys && (
                  <text
                    x={pillX + pillW / 2}
                    y={y + 19}
                    textAnchor="middle"
                    fill="#de2424"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    via diode
                  </text>
                )}

                {/* Tiny side badge on DOL-101 when active */}
                {hasMultipleSides && sideTag && isActive && (
                  <text
                    x={pillX + pillW / 2}
                    y={y + (isVsys ? 31 : 17)}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="8.5"
                    fontWeight="700"
                    opacity="0.7"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {sideTag === 'bottom' ? 'BOTTOM' : 'TOP'}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive wire legend pills */}
      <div className={styles.wireChips} role="list" aria-label="Wire connections">
        {visibleSignals.map((sig) => {
          const isActive = activeSignalId === sig.id;
          const sideTag = signalSideMap[sig.id];
          return (
            <button
              key={sig.id}
              type="button"
              className={clsx(styles.wireChip, isActive && styles.wireChipActive)}
              style={{'--wire-color': sig.color}}
              onMouseEnter={() => onHoverSignal(sig.id)}
              onMouseLeave={() => onHoverSignal(null)}
              onClick={() => onSelectSignal(sig.id)}
            >
              <span className={styles.wireDot} />
              <span className={styles.wireChipName}>{sig.label}</span>
              <span className={styles.wireChipSig}>{sig.signal}</span>
              {hasMultipleSides && sideTag && (
                <span className={styles.wireSideTag}>
                  {sideTag === 'bottom' ? 'BOT' : 'TOP'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className={styles.wireLengthBanner}>
        <IconRuler2 size={15} stroke={2} aria-hidden="true" />
        <span>{wireLengthNote}</span>
      </div>
    </aside>
  );
}
