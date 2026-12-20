import React from 'react';
import clsx from 'clsx';
import {IconAlertTriangle, IconBolt} from '@tabler/icons-react';
import styles from './styles.module.css';

export default function SchottkyDiodeGuide({diode, isHighlighted, onFocusVsys}) {
  return (
    <section
      className={clsx(
        styles.diodeCard,
        isHighlighted && styles.diodeCardHighlighted,
      )}
      aria-label="VSYS Schottky diode wiring instructions"
    >
      <div className={styles.diodeHeader}>
        <div className={styles.diodeTitleRow}>
          <span className={styles.diodeIconBadge} aria-hidden="true">
            <IconBolt size={16} stroke={2.4} />
          </span>
          <h4 className={styles.diodeTitle}>{diode.title}</h4>
        </div>
        <button
          type="button"
          className={styles.diodeFocusBtn}
          onClick={onFocusVsys}
        >
          Locate 5V pad on board
        </button>
      </div>

      <div className={styles.diodeBody}>
        {/* Visual schematic showing exact physical diode orientation */}
        <div className={styles.diodeSchematicWrap}>
          <svg
            viewBox="0 0 540 132"
            className={styles.diodeSchematicSvg}
            role="img"
            aria-label="Schematic showing GameCube 5V pad connected through a Schottky diode with its silver cathode stripe facing Pico VSYS Pin 39"
          >
            {/* Left endpoint: GameCube 5V */}
            <rect
              x="6"
              y="34"
              width="116"
              height="42"
              rx="8"
              className={styles.schBox}
            />
            <text x="64" y="51" textAnchor="middle" className={styles.schBoxTitle}>
              GameCube
            </text>
            <text x="64" y="66" textAnchor="middle" className={styles.schBoxAccent}>
              5V Pad
            </text>

            {/* Wire from GameCube to Diode Anode */}
            <line
              x1="122"
              y1="55"
              x2="206"
              y2="55"
              stroke="#de2424"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Silver diode lead left */}
            <line
              x1="196"
              y1="55"
              x2="226"
              y2="55"
              stroke="#9aa3ad"
              strokeWidth="4"
            />

            {/* Axial Schottky diode body */}
            <rect
              x="226"
              y="35"
              width="88"
              height="40"
              rx="7"
              fill="#23262d"
              stroke="#111317"
              strokeWidth="1.5"
            />
            {/* Subtle highlight along top of cylinder */}
            <rect
              x="230"
              y="39"
              width="80"
              height="6"
              rx="3"
              fill="rgba(255,255,255,0.14)"
            />
            {/* Silver/white CATHODE STRIPE facing right (VSYS) */}
            <rect
              x="293"
              y="35.5"
              width="12"
              height="39"
              fill="#e6ebf0"
            />
            <text
              x="261"
              y="58"
              textAnchor="middle"
              fill="#c5ccd4"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              1N5819
            </text>

            {/* Silver diode lead right */}
            <line
              x1="314"
              y1="55"
              x2="344"
              y2="55"
              stroke="#9aa3ad"
              strokeWidth="4"
            />
            {/* Wire from Diode Cathode to Pico VSYS */}
            <line
              x1="334"
              y1="55"
              x2="418"
              y2="55"
              stroke="#de2424"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Direction arrowhead into Pico */}
            <polygon points="418,55 408,49 408,61" fill="#de2424" />

            {/* Right endpoint: Pico VSYS */}
            <rect
              x="418"
              y="34"
              width="116"
              height="42"
              rx="8"
              className={styles.schBoxPico}
            />
            <text x="476" y="51" textAnchor="middle" className={styles.schBoxTitle}>
              Pico Pin 39
            </text>
            <text x="476" y="66" textAnchor="middle" className={styles.schBoxAccent}>
              VSYS
            </text>

            {/* Top callout pointing to the cathode stripe */}
            <line
              x1="299"
              y1="21"
              x2="299"
              y2="33"
              stroke="#de2424"
              strokeWidth="1.8"
            />
            <polygon points="299,34 295,27 303,27" fill="#de2424" />
            <text
              x="299"
              y="14"
              textAnchor="middle"
              className={styles.schStripeNote}
            >
              Silver stripe (cathode) faces VSYS →
            </text>

            {/* Schematic Schottky symbol below body */}
            <g transform="translate(270, 96)">
              <line x1="-38" y1="0" x2="-10" y2="0" className={styles.schSymStroke} strokeWidth="2" />
              <polygon points="-10,-9 -10,9 8,0" className={styles.schSymFill} />
              <path
                d="M 12,-9 L 8,-9 L 8,9 L 4,9"
                fill="none"
                className={styles.schSymStroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="8" y1="0" x2="38" y2="0" className={styles.schSymStroke} strokeWidth="2" />
              <text x="-46" y="3.5" textAnchor="end" className={styles.schMuted}>
                Anode (+)
              </text>
              <text x="46" y="3.5" textAnchor="start" className={styles.schMuted}>
                Cathode (−)
              </text>
            </g>

            {/* Bottom warning */}
            <text x="270" y="124" textAnchor="middle" className={styles.schMutedSmall}>
              Current flows from GameCube 5V into Pico VSYS · Blocks 5V back-feed from USB
            </text>
          </svg>
        </div>

        {/* Textual explanation + compatible diodes */}
        <div className={styles.diodeDetails}>
          <p className={styles.diodeSummary}>{diode.summary}</p>
          <p className={styles.diodeOrientation}>
            <strong>Polarity:</strong> {diode.orientationNote}
          </p>

          <ul className={styles.diodeWhyList}>
            {diode.whyPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>

          <div className={styles.diodeFooterRow}>
            <div className={styles.diodeChips}>
              <span className={styles.diodeChipsLabel}>Compatible diodes:</span>
              {diode.compatibleDiodes.map((part) => (
                <code key={part} className={styles.diodeCode}>
                  {part}
                </code>
              ))}
            </div>
          </div>
          {diode.diodeSpecNote && (
            <p className={styles.diodeSpecNote}>{diode.diodeSpecNote}</p>
          )}
        </div>
      </div>
    </section>
  );
}
