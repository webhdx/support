import React from 'react';
import A from './gamecube_button_color_a.svg';
import B from './gamecube_button_color_b.svg';
import X from './gamecube_button_x.svg';
import Y from './gamecube_button_y.svg';
import Z from './gamecube_button_z.svg';
import L from './gamecube_trigger_l.svg';
import R from './gamecube_trigger_r.svg';
import START from './gamecube_button_start.svg';
import styles from './styles.module.css';

// Kenney Input Prompts 1.5 (CC0), https://kenney.nl/assets/input-prompts
const buttons = {A, B, X, Y, Z, L, R, START};

export default function GCButton({name}) {
  const Icon = buttons[name];
  return (
    <Icon
      viewBox={name === 'START' ? '12 12 40 40' : '6 6 52 52'}
      className={styles.button}
      role="img"
      aria-label={name}
    />
  );
}
