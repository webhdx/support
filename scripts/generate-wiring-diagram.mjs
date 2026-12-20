#!/usr/bin/env node
/**
 * Generates high-resolution static PicoBoot v2 wiring diagram images
 * (PNG + JPG) for GitHub README / offline reference directly from
 * src/components/PicoBootWiring/wiringData.json.
 *
 * Usage:
 *   node scripts/generate-wiring-diagram.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DATA_PATH = path.join(ROOT, 'src/components/PicoBootWiring/wiringData.json');
const OUT_PNG = path.join(ROOT, 'static/img/picoboot-v2/wiring-diagram.png');
const OUT_JPG = path.join(ROOT, 'static/img/picoboot-v2/wiring-diagram.jpg');

const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
const signalsById = Object.fromEntries(data.signals.map((s) => [s.id, s]));

function toDataUri(absPath, mime) {
  const buf = fs.readFileSync(absPath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCalloutGeometry(dir, label) {
  const isWide = label.length > 4;
  const pillW = isWide ? 74 : 40;
  const pillH = 22;
  const dist = isWide ? 28 : 25;
  switch (dir) {
    case 'up':
      return {cx: 0, cy: -dist, pillW, pillH};
    case 'down':
      return {cx: 0, cy: dist, pillW, pillH};
    case 'left':
      return {cx: -(pillW / 2 + 16), cy: 0, pillW, pillH};
    case 'right':
      return {cx: pillW / 2 + 16, cy: 0, pillW, pillH};
    case 'down-left':
      return {cx: -14, cy: dist + 4, pillW, pillH};
    case 'down-right':
      return {cx: 14, cy: dist + 4, pillW, pillH};
    default:
      return {cx: 0, cy: dist, pillW, pillH};
  }
}

function renderCalloutSvg(pt, sig, scale) {
  const {cx, cy, pillW, pillH} = getCalloutGeometry(pt.dir, sig.label);
  const tipOffset = 3.2;
  const len = Math.hypot(cx, cy) || 1;
  const ux = cx / len;
  const uy = cy / len;
  const px = -uy;
  const py = ux;

  const tipX = ux * tipOffset;
  const tipY = uy * tipOffset;
  const baseDist = Math.max(8, len - pillH * 0.25);
  const spread = 6.5;
  const bx1 = ux * baseDist + px * spread;
  const by1 = uy * baseDist + py * spread;
  const bx2 = ux * baseDist - px * spread;
  const by2 = uy * baseDist - py * spread;

  const bridgeSvg = pt.bridgeTo
    ? `<line x1="${pt.x}" y1="${pt.y}" x2="${pt.bridgeTo.x}" y2="${pt.bridgeTo.y}" stroke="#000000" stroke-width="8" stroke-linecap="round" />
       <line x1="${pt.x}" y1="${pt.y}" x2="${pt.bridgeTo.x}" y2="${pt.bridgeTo.y}" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />`
    : '';

  const ringScale = Math.min(scale, 1.15);

  return `
    ${bridgeSvg}
    <g transform="translate(${pt.x}, ${pt.y})">
      <circle r="${4.2 * ringScale}" fill="rgba(255,255,255,0.22)" stroke="${sig.color}" stroke-width="${1.8 * ringScale}" />
      <circle r="${1.4 * ringScale}" fill="#ffffff" stroke="#000000" stroke-width="${0.5 * ringScale}" />
      <g transform="scale(${scale})" filter="url(#pinShadow)">
        <polygon points="${tipX},${tipY} ${bx1},${by1} ${bx2},${by2}" fill="${sig.color}" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" />
        <rect x="${cx - pillW / 2}" y="${cy - pillH / 2}" width="${pillW}" height="${pillH}" rx="${pillH / 2}" fill="${sig.color}" stroke="#ffffff" stroke-width="1.6" />
        <polygon points="${tipX},${tipY} ${bx1},${by1} ${bx2},${by2}" fill="${sig.color}" />
        <rect x="${cx - pillW / 2 + 0.8}" y="${cy - pillH / 2 + 0.8}" width="${pillW - 1.6}" height="${pillH - 1.6}" rx="${(pillH - 1.6) / 2}" fill="${sig.color}" />
        <text x="${cx}" y="${cy + 0.6}" text-anchor="middle" dominant-baseline="central" fill="${sig.textColor}"
          font-size="${sig.label.length > 4 ? 10.5 : 11.5}" font-weight="700"
          font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif">${escapeXml(sig.label)}</text>
      </g>
    </g>
  `;
}

function renderBoardDetailSvg(side, imgDataUri, region, markerScale) {
  const {x, y, w, h} = region;
  const callouts = side.points
    .map((pt) => {
      const sig = signalsById[pt.signalId];
      return sig ? renderCalloutSvg(pt, sig, markerScale) : '';
    })
    .join('\n');

  return `
    <svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice" class="board-svg">
      <defs>
        <filter id="pinShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" flood-color="#000000" flood-opacity="0.45" />
        </filter>
      </defs>
      <image href="${imgDataUri}" x="0" y="0" width="1000" height="1333.33" preserveAspectRatio="none" />
      ${callouts}
    </svg>
  `;
}

function renderOverviewSvg(imgDataUri, region) {
  const {x, y, w, h} = region;
  return `
    <svg viewBox="0 0 1000 1333.33" preserveAspectRatio="xMidYMid meet" class="overview-svg">
      <image href="${imgDataUri}" x="0" y="0" width="1000" height="1333.33" preserveAspectRatio="none" />
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(222, 36, 36, 0.22)" stroke="#111111" stroke-width="24" rx="14" />
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#ff3b5c" stroke-width="10" rx="14" />
    </svg>
  `;
}

function renderPicoSvg(picoDataUri) {
  const refPins = [
    {num: '1', x: -10, y: 43, anchor: 'end'},
    {num: '2', x: -10, y: 65, anchor: 'end'},
    {num: '3', x: -10, y: 87, anchor: 'end'},
    {num: '40', x: 205, y: 43, anchor: 'start'},
  ]
    .map(
      (r) =>
        `<text x="${r.x}" y="${r.y + 0.5}" text-anchor="${r.anchor}" dominant-baseline="central" fill="#6b7280" font-size="11" font-weight="700" font-family="ui-monospace, Menlo, monospace">${r.num}</text>`,
    )
    .join('\n');

  const pins = data.signals
    .map((sig) => {
      const isLeft = sig.picoSide === 'left';
      const isVsys = sig.id === 'vsys';
      const {x, y} = sig.picoPos;
      const pillW = isLeft ? 54 : 58;
      const pillH = 21;
      const pillX = isLeft ? -60 : 201;
      const lineX1 = isLeft ? pillX + pillW : x + 7.5;
      const lineX2 = isLeft ? x - 7.5 : pillX;
      const labelXml = isVsys
        ? `<text x="${pillX + pillW / 2}" y="${y + 0.5}" text-anchor="middle" dominant-baseline="central" fill="${sig.textColor}" font-size="12" font-weight="800" font-family="system-ui, -apple-system, sans-serif">${escapeXml(sig.label)}</text>
           <text x="${pillX + pillW / 2}" y="${y + 20}" text-anchor="middle" fill="#de2424" font-size="10" font-weight="700" font-family="system-ui, -apple-system, sans-serif">via diode</text>`
        : `<text x="${pillX + pillW / 2}" y="${y + 0.5}" text-anchor="middle" dominant-baseline="central" fill="${sig.textColor}" font-size="12.5" font-weight="800" font-family="system-ui, -apple-system, sans-serif">${escapeXml(sig.label)}</text>`;
      return `
        <g>
          <line x1="${lineX1}" y1="${y}" x2="${lineX2}" y2="${y}" stroke="${sig.color}" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="${x}" cy="${y}" r="7.2" fill="${sig.color}" stroke="#ffffff" stroke-width="2.2" />
          <circle cx="${x}" cy="${y}" r="2.2" fill="#ffffff" />
          <rect x="${pillX}" y="${y - pillH / 2}" width="${pillW}" height="${pillH}" rx="8" fill="${sig.color}" />
          ${labelXml}
        </g>
      `;
    })
    .join('\n');

  return `
    <svg viewBox="-64 0 328 485" class="pico-svg">
      <image href="${picoDataUri}" x="0" y="0" width="195" height="485" />
      ${refPins}
      ${pins}
    </svg>
  `;
}

function buildHtml() {
  const logoUri = toDataUri(path.join(ROOT, 'static/img/picoboot/logo.svg'), 'image/svg+xml');
  const picoUri = toDataUri(path.join(ROOT, 'static/img/picoboot-v2/pico-boards/pico2w.webp'), 'image/webp');
  const dol001TopUri = toDataUri(path.join(ROOT, 'static/img/picoboot-v2/wiring/dol001-top.webp'), 'image/webp');
  const dol101TopUri = toDataUri(path.join(ROOT, 'static/img/picoboot-v2/wiring/dol101-top.webp'), 'image/webp');
  const dol101BotUri = toDataUri(path.join(ROOT, 'static/img/picoboot-v2/wiring/dol101-bottom.webp'), 'image/webp');

  const dol001 = data.boards.find((b) => b.id === 'dol-001');
  const dol101 = data.boards.find((b) => b.id === 'dol-101');
  const dol001Top = dol001.sides[0];
  const dol101Top = dol101.sides.find((s) => s.id === 'top');
  const dol101Bot = dol101.sides.find((s) => s.id === 'bottom');

  const dol001Region = {x: 118, y: 735, w: 505, h: 315};
  const dol101TopRegion = {x: 185, y: 810, w: 435, h: 300};
  const dol101BotRegion = {x: 355, y: 710, w: 325, h: 285};

  const legendRows = data.signals
    .map(
      (s) => `
      <div class="legend-row${s.id === 'vsys' ? ' legend-row--wide' : ''}">
        <span class="legend-pill" style="background:${s.color};color:${s.textColor}">${escapeXml(s.label)}</span>
        <span class="legend-sig">${escapeXml(s.signal)}</span>
        <span class="legend-pin">Pin ${s.picoPin}</span>
      </div>`,
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 2400px;
    height: 1860px;
    overflow: hidden;
    background: #ffffff;
    color: #14171c;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 2400px;
    height: 1860px;
    padding: 46px 66px 38px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  /* Header — aligned on the exact same 2-column grid as .main so "wiring diagram" lines up with DOL-001/DOL-101 */
  .header {
    display: grid;
    grid-template-columns: 545px 1fr;
    gap: 48px;
    align-items: center;
    padding-bottom: 24px;
    border-bottom: 2px solid #ebedf0;
  }
  .header-right {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 22px;
  }
  .brand img {
    width: 96px;
    height: 96px;
  }
  .brand-title {
    font-size: 62px;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .brand-ver {
    font-size: 27px;
    font-weight: 500;
    color: #4f5866;
    margin-top: 6px;
    text-align: right;
  }
  .header-mid {
    font-size: 40px;
    font-weight: 700;
    color: #1c2026;
  }

  /* Main body grid */
  .main {
    display: grid;
    grid-template-columns: 545px 1fr;
    gap: 48px;
    flex: 1;
    padding-top: 30px;
    min-height: 0;
  }

  /* Left Pico Column */
  .pico-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    background: #f8f9fb;
    border: 2px solid #e5e8ee;
    border-radius: 22px;
    padding: 24px 20px 22px;
  }
  .wire-length {
    text-align: center;
    font-size: 23px;
    font-weight: 700;
    line-height: 1.3;
    color: #1c2026;
  }
  .pico-svg {
    width: 100%;
    max-width: 505px;
    max-height: 1160px;
    height: auto;
    display: block;
    margin: 4px 0;
  }
  .legend {
    width: 100%;
    border-top: 2px solid #e5e8ee;
    padding-top: 16px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 14px;
  }
  .legend-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 17px;
  }
  .legend-row--wide {
    grid-column: 1 / -1;
  }
  .legend-pill {
    font-size: 14px;
    font-weight: 800;
    padding: 3px 9px;
    border-radius: 999px;
    white-space: nowrap;
  }
  .legend-sig {
    font-weight: 700;
    color: #1f242c;
    white-space: nowrap;
  }
  .legend-pin {
    color: #657080;
    font-size: 15px;
    margin-left: auto;
    white-space: nowrap;
  }

  /* Right Boards Column */
  .boards-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 28px;
  }

  .section-tag {
    display: inline-block;
    background: #c8256a;
    color: #ffffff;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: 0.02em;
    padding: 8px 26px;
    border-radius: 8px;
    margin-bottom: 10px;
  }
  .bridge-note {
    font-size: 22px;
    color: #2d3440;
    margin-bottom: 14px;
  }

  /* Row 1: DOL-001 + VSYS Card */
  .row-top {
    display: grid;
    grid-template-columns: 1.18fr 0.82fr;
    gap: 34px;
    align-items: stretch;
  }

  .board-frame {
    position: relative;
    border: 4px solid #c8256a;
    border-radius: 14px;
    overflow: hidden;
    background: #14171a;
  }
  .dol001-frame {
    height: 595px;
  }
  .board-svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* Inset overview map on DOL-001 */
  .inset-map {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 192px;
    border-radius: 10px;
    overflow: hidden;
    border: 3px solid #14171a;
    background: #ffffff;
    box-shadow: 0 8px 22px rgba(0,0,0,0.4);
  }
  .overview-svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .side-strip {
    background: #c8256a;
    color: #ffffff;
    text-align: center;
    font-size: 21px;
    font-weight: 800;
    letter-spacing: 0.06em;
    padding: 5px 0;
  }

  /* VSYS Schottky Diode Box */
  .vsys-box {
    border: 4px solid #de2424;
    border-radius: 14px;
    background: #fffafa;
    padding: 24px 26px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 595px;
    overflow: hidden;
  }
  .vsys-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }
  .vsys-title {
    font-size: 25px;
    font-weight: 800;
    color: #b91c1c;
  }
  .vsys-text {
    font-size: 19.5px;
    line-height: 1.4;
    color: #20252d;
  }
  .vsys-text + .vsys-text {
    margin-top: 8px;
  }
  .diode-diagram-box {
    background: #ffffff;
    border: 2px solid #f1d4d4;
    border-radius: 12px;
    padding: 12px 14px 8px;
    margin: 10px 0;
  }
  .diode-svg {
    width: 100%;
    height: auto;
    display: block;
  }
  .diodes-footer {
    padding-top: 10px;
    border-top: 2px solid #f2dada;
  }
  .diodes-list {
    font-size: 18px;
    color: #1c2026;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  .diodes-list strong {
    width: 100%;
    font-size: 16.5px;
    color: #5c6573;
    margin-bottom: 1px;
  }
  .diode-chip {
    display: inline-block;
    background: #f1f3f7;
    border: 1.5px solid #d4d9e2;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 700;
    font-size: 17px;
    padding: 3px 8px;
    border-radius: 6px;
  }
  .diodes-spec {
    width: 100%;
    font-size: 15px;
    color: #5c6573;
    margin-top: 2px;
  }
  .no-3v3 {
    background: #de2424;
    color: #ffffff;
    font-size: 16px;
    font-weight: 800;
    padding: 6px 12px;
    border-radius: 7px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  /* Row 2: DOL-101 TOP & BOTTOM (large side-by-side detail frames with inset maps) */
  .dol101-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
  .dol101-frame {
    height: 675px;
  }
  .inset-map--compact {
    width: 174px;
  }

  /* Footer */
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 18px;
    font-size: 21px;
    color: #5c6573;
  }
</style>
</head>
<body>
  <div class="page">
    <header class="header">
      <div class="brand">
        <img src="${logoUri}" alt="PicoBoot logo" />
        <div>
          <div class="brand-title">PicoBoot</div>
          <div class="brand-ver">${escapeXml(data.version)}</div>
        </div>
      </div>
      <div class="header-right">
        <div class="header-mid">wiring diagram</div>
      </div>
    </header>

    <main class="main">
      <!-- Left: Pico 2 W pinout -->
      <section class="pico-col">
        <div class="wire-length">Wires should not be longer than<br />10–12 cm (4–5 in)</div>
        ${renderPicoSvg(picoUri)}
        <div class="legend">
          ${legendRows}
        </div>
      </section>

      <!-- Right: Motherboards + VSYS guide -->
      <section class="boards-col">
        <!-- Row 1: DOL-001 + VSYS diode guide -->
        <div>
          <div class="section-tag">DOL-001</div>
          <div class="bridge-note">Bridge two points on Serial Port 1 as shown and solder the <strong>GND</strong> wire to them. All points are on the <strong>TOP (SIDE-A)</strong>.</div>
          <div class="row-top">
            <div class="board-frame dol001-frame">
              ${renderBoardDetailSvg(dol001Top, dol001TopUri, dol001Region, 1.05)}
              <div class="inset-map">
                ${renderOverviewSvg(dol001TopUri, dol001Region)}
                <div class="side-strip">TOP</div>
              </div>
            </div>

            <div class="vsys-box">
              <div>
                <div class="vsys-head">
                  <div class="vsys-title">${escapeXml(data.diode.title)}</div>
                </div>
                <p class="vsys-text">${escapeXml(data.diode.summary)}</p>
                <p class="vsys-text">
                  <strong>Polarity:</strong> ${escapeXml(data.diode.orientationNote)} ${escapeXml(data.diode.whyPoints[1] || '')}
                </p>
              </div>

              <div class="diode-diagram-box">
                <svg viewBox="0 0 540 132" class="diode-svg">
                  <rect x="6" y="34" width="116" height="42" rx="8" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1.8" />
                  <text x="64" y="51" text-anchor="middle" fill="#14171c" font-size="12" font-weight="700">GameCube</text>
                  <text x="64" y="67" text-anchor="middle" fill="#de2424" font-size="12" font-weight="800">5V Pad</text>

                  <line x1="122" y1="55" x2="206" y2="55" stroke="#de2424" stroke-width="4.5" stroke-linecap="round" />
                  <line x1="196" y1="55" x2="226" y2="55" stroke="#9aa3ad" stroke-width="4.5" />

                  <rect x="226" y="35" width="88" height="40" rx="7" fill="#23262d" stroke="#111317" stroke-width="1.5" />
                  <rect x="230" y="39" width="80" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
                  <rect x="293" y="35.5" width="12" height="39" fill="#e6ebf0" />
                  <text x="261" y="59" text-anchor="middle" fill="#cfd6de" font-size="10.5" font-weight="700" font-family="ui-monospace, Menlo, monospace">1N5819</text>

                  <line x1="314" y1="55" x2="344" y2="55" stroke="#9aa3ad" stroke-width="4.5" />
                  <line x1="334" y1="55" x2="418" y2="55" stroke="#de2424" stroke-width="4.5" stroke-linecap="round" />
                  <polygon points="418,55 407,48.5 407,61.5" fill="#de2424" />

                  <rect x="418" y="34" width="116" height="42" rx="8" fill="#ecfdf3" stroke="#2e8555" stroke-width="1.8" />
                  <text x="476" y="51" text-anchor="middle" fill="#14171c" font-size="12" font-weight="700">Pico Pin 39</text>
                  <text x="476" y="67" text-anchor="middle" fill="#de2424" font-size="12" font-weight="800">VSYS</text>

                  <line x1="299" y1="21" x2="299" y2="33" stroke="#de2424" stroke-width="2" />
                  <polygon points="299,34 295,27 303,27" fill="#de2424" />
                  <text x="299" y="14" text-anchor="middle" fill="#b91c1c" font-size="12" font-weight="800">Silver stripe (cathode) faces VSYS →</text>

                  <g transform="translate(270, 98)">
                    <line x1="-38" y1="0" x2="-10" y2="0" stroke="#374151" stroke-width="2.2" />
                    <polygon points="-10,-9 -10,9 8,0" fill="#374151" />
                    <path d="M 12,-9 L 8,-9 L 8,9 L 4,9" fill="none" stroke="#374151" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                    <line x1="8" y1="0" x2="38" y2="0" stroke="#374151" stroke-width="2.2" />
                    <text x="-46" y="4" text-anchor="end" fill="#4b5563" font-size="11" font-weight="700">Anode (+)</text>
                    <text x="46" y="4" text-anchor="start" fill="#4b5563" font-size="11" font-weight="700">Cathode (−)</text>
                  </g>
                  <text x="270" y="125" text-anchor="middle" fill="#6b7280" font-size="10.5" font-weight="600">Blocks 5V back-feed from USB into the GameCube</text>
                </svg>
              </div>

              <div class="diodes-footer">
                <div class="diodes-list">
                  <strong>Compatible Schottky diodes:</strong>
                  ${data.diode.compatibleDiodes.map((d) => `<span class="diode-chip">${escapeXml(d)}</span>`).join('')}
                  <span class="diodes-spec">${escapeXml(data.diode.diodeSpecNote || '')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 2: DOL-101 TOP & BOTTOM -->
        <div>
          <div class="section-tag">DOL-101</div>
          <div class="bridge-note">Bridge two points on Serial Port 1 as shown and solder the <strong>GND</strong> wire to them. <strong>U10</strong> and <strong>GP2 (INT)</strong> are on the <strong>BOTTOM (SIDE-B)</strong>.</div>
          <div class="dol101-grid">
            <div class="board-frame dol101-frame">
              ${renderBoardDetailSvg(dol101Top, dol101TopUri, dol101TopRegion, 0.94)}
              <div class="inset-map inset-map--compact">
                ${renderOverviewSvg(dol101TopUri, dol101TopRegion)}
                <div class="side-strip">TOP</div>
              </div>
            </div>

            <div class="board-frame dol101-frame">
              ${renderBoardDetailSvg(dol101Bot, dol101BotUri, dol101BotRegion, 0.78)}
              <div class="inset-map inset-map--compact">
                ${renderOverviewSvg(dol101BotUri, dol101BotRegion)}
                <div class="side-strip">BOTTOM</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>Interactive zoomable diagram available at <strong>support.webhdx.dev/gc/picoboot-v2/installation-guide#wiring</strong></span>
      <span>© 2024–2026 webhdx</span>
    </footer>
  </div>
</body>
</html>`;
}

function findChrome() {
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    'google-chrome',
    'chromium',
  ];
  for (const c of candidates) {
    if (c.startsWith('/') && fs.existsSync(c)) return c;
  }
  return 'google-chrome';
}

function main() {
  const html = buildHtml();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'picoboot-wiring-'));
  const htmlPath = path.join(tmpDir, 'diagram.html');
  fs.writeFileSync(htmlPath, html, 'utf8');

  const chrome = findChrome();
  console.log(`Rendering static wiring diagram via ${chrome}...`);
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--window-size=2400,1860',
      '--force-device-scale-factor=1',
      `--screenshot=${OUT_PNG}`,
      `file://${htmlPath}`,
    ],
    {stdio: 'inherit'},
  );

  // Also create a compact high-quality JPEG copy for GitHub README
  try {
    execFileSync('magick', [OUT_PNG, '-quality', '92', OUT_JPG], {stdio: 'inherit'});
  } catch {
    console.warn('ImageMagick not found; skipping JPG export.');
  }

  fs.rmSync(tmpDir, {recursive: true, force: true});
  console.log(`Generated:\n  ${OUT_PNG}\n  ${OUT_JPG}`);
}

main();
