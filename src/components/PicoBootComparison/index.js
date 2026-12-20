import React, {useState} from 'react';
import styles from './styles.module.css';

const mods = ['PicoBoot v2', 'PicoLoader', 'FlippyDrive', 'GC Loader', 'CubeODE'];
const yes = <span role="img" aria-label="Yes">✅</span>;
const no = <span role="img" aria-label="No">❌</span>;

const rows = [
  ['Hardware price', '$4–7', '€16 / €24', '$49', '€95', '$59.99'],
  ['Hardware', 'mass produced Raspberry Pi Pico', 'Pico + custom flex cable or custom board', 'Custom board', 'Custom board', 'Custom board'],
  ['Open-source', yes, yes, no, no, no],
  ['Online & LAN play over Wi-Fi', yes, no, no, no, no],
  ['RTC-DOL replacement', yes, no, no, no, no],
  ['ARAM expansion', yes, no, no, no, no],
  ['Add-on hardware (cheap HDMI, OLED/LCD screens, RGB LEDs)', yes, no, no, no, no],
  ['Retains disc drive', yes, yes, yes, no, no],
  ['Installation', 'Easy soldering', 'Flex cable', 'Flex cable', 'Plug and play', 'Plug and play'],
];

export default function PicoBootComparison() {
  const [selected, setSelected] = useState('PicoLoader');
  const cellClass = mod => mod === mods[0] ? styles.primary :
    mod !== selected ? styles.extra : undefined;

  return (
    <div className={styles.wrapper}>
      <label className={styles.picker}>
        Compare PicoBoot with
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          {mods.slice(1).map(mod => <option key={mod}>{mod}</option>)}
        </select>
      </label>
      <table className={styles.matrix} aria-label="GameCube mod comparison">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {mods.map(mod => <th key={mod} scope="col" className={cellClass(mod)}>{mod}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([feature, ...values]) => (
            <tr key={feature}>
              <th scope="row">{feature}</th>
              {values.map((value, i) => <td key={mods[i]} className={cellClass(mods[i])}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
