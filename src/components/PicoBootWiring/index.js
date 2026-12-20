import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import {
  IconFlipHorizontal,
  IconInfoCircle,
  IconLayersSubtract,
} from '@tabler/icons-react';
import wiringData from './wiringData.json';
import BoardViewport from './BoardViewport';
import PicoPanel from './PicoPanel';
import SchottkyDiodeGuide from './SchottkyDiodeGuide';
import styles from './styles.module.css';

function parseWiringHash(rawHash) {
  const hash = (rawHash || '').replace(/^#/, '').trim().toLowerCase();
  if (!hash) return null;

  // Accept: dol001, dol-001, dol001-top, dol101, dol-101, dol101-top, dol101-bottom,
  // dol-101-bottom, top, bottom (and optional "wiring-" prefix).
  const normalized = hash.replace(/^wiring[-_]?/, '');
  const tokens = normalized.split(/[-_]+/).filter(Boolean);
  if (tokens.length === 0) return null;

  let boardId = null;
  let sideId = null;

  if (normalized === 'dol001' || normalized === 'dol-001' || tokens[0] === 'dol001' || (tokens[0] === 'dol' && tokens[1] === '001')) {
    boardId = 'dol-001';
  } else if (normalized === 'dol101' || normalized === 'dol-101' || tokens[0] === 'dol101' || (tokens[0] === 'dol' && tokens[1] === '101')) {
    boardId = 'dol-101';
  }

  if (tokens.includes('bottom')) {
    sideId = 'bottom';
    if (!boardId) boardId = 'dol-101';
  } else if (tokens.includes('top')) {
    sideId = 'top';
  }

  if (!boardId && !sideId) return null;

  // DOL-001 only has a top side
  if (boardId === 'dol-001') {
    sideId = 'top';
  } else if (boardId === 'dol-101' && !sideId) {
    sideId = 'top';
  }

  return {boardId, sideId};
}

function buildWiringHash(boardId, sideId) {
  if (boardId === 'dol-001') return '#dol001';
  if (boardId === 'dol-101') return sideId === 'bottom' ? '#dol101-bottom' : '#dol101-top';
  return '#wiring';
}

export default function PicoBootWiring() {
  const [boardId, setBoardId] = useState(wiringData.boards[0].id);
  const [sideId, setSideId] = useState('top');
  const [hoveredSignalId, setHoveredSignalId] = useState(null);
  const [selectedSignalId, setSelectedSignalId] = useState(null);
  const [focusRequest, setFocusRequest] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const wrapperRef = useRef(null);
  const flipTimerRef = useRef(null);

  const signalsById = useMemo(() => {
    const map = {};
    for (const sig of wiringData.signals) {
      map[sig.id] = sig;
    }
    return map;
  }, []);

  const board = useMemo(
    () => wiringData.boards.find((b) => b.id === boardId) || wiringData.boards[0],
    [boardId],
  );

  const hasMultipleSides = board.sides.length > 1;

  const currentSide = useMemo(
    () => board.sides.find((s) => s.id === sideId) || board.sides[0],
    [board, sideId],
  );

  // Map each signalId -> which side ('top' | 'bottom') it belongs to on the active board
  const signalSideMap = useMemo(() => {
    const map = {};
    for (const s of board.sides) {
      for (const pt of s.points) {
        map[pt.signalId] = s.id;
      }
    }
    return map;
  }, [board]);

  const activeSignalId = hoveredSignalId || selectedSignalId;

  const activePointInfo = useMemo(() => {
    if (!activeSignalId) return null;
    const sig = signalsById[activeSignalId];
    if (!sig) return null;
    for (const s of board.sides) {
      const pt = s.points.find((p) => p.signalId === activeSignalId);
      if (pt) {
        return {signal: sig, point: pt, side: s};
      }
    }
    return null;
  }, [activeSignalId, board, signalsById]);

  const updateUrlHash = useCallback((nextBoardId, nextSideId) => {
    if (typeof window === 'undefined') return;
    const nextHash = buildWiringHash(nextBoardId, nextSideId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const triggerSideFlip = useCallback(
    (nextSideId, {syncHash = true} = {}) => {
      if (flipTimerRef.current) {
        clearTimeout(flipTimerRef.current);
      }
      if (syncHash) {
        updateUrlHash(boardId, nextSideId);
      }
      setIsFlipping(true);
      flipTimerRef.current = setTimeout(() => {
        setSideId(nextSideId);
        flipTimerRef.current = setTimeout(() => {
          setIsFlipping(false);
        }, 150);
      }, 110);
    },
    [boardId, updateUrlHash],
  );

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  // Sync board & side from URL hash on initial load and hashchange (#dol001, #dol101, #dol101-top, #dol101-bottom, #top, #bottom)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyHash = (shouldScroll) => {
      const parsed = parseWiringHash(window.location.hash);
      if (!parsed) return;
      if (parsed.boardId) {
        setBoardId(parsed.boardId);
      }
      if (parsed.sideId) {
        setSideId(parsed.sideId);
      }
      setSelectedSignalId(null);
      setHoveredSignalId(null);
      setFocusRequest(null);

      if (shouldScroll && wrapperRef.current) {
        requestAnimationFrame(() => {
          wrapperRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
        });
      }
    };

    applyHash(true);

    const onHashChange = () => applyHash(true);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Handle board model switch
  const handleSelectBoard = (nextBoardId) => {
    if (nextBoardId === boardId) return;
    setBoardId(nextBoardId);
    setSideId('top');
    setSelectedSignalId(null);
    setHoveredSignalId(null);
    setFocusRequest(null);
    updateUrlHash(nextBoardId, 'top');
  };

  // Handle selecting a signal (from Pico, wire chip, or board callout)
  const handleSelectSignal = useCallback(
    (sigId, {fromBoard = false} = {}) => {
      if (!sigId) {
        setSelectedSignalId(null);
        return;
      }

      // Clicking the already-locked signal on the same side toggles it off (unless focusing from diode button)
      if (selectedSignalId === sigId && fromBoard) {
        setSelectedSignalId(null);
        return;
      }

      setSelectedSignalId(sigId);
      const targetSide = signalSideMap[sigId];
      if (!targetSide) return;

      if (targetSide !== currentSide.id) {
        triggerSideFlip(targetSide);
        setTimeout(() => {
          setFocusRequest({signalId: sigId, nonce: Date.now()});
        }, 160);
      } else {
        setFocusRequest({signalId: sigId, nonce: Date.now()});
      }
    },
    [selectedSignalId, signalSideMap, currentSide.id, triggerSideFlip],
  );

  // Fullscreen keyboard Escape and body scroll lock
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const handleFlipToggle = () => {
    if (!hasMultipleSides) return;
    const nextSide = currentSide.id === 'top' ? 'bottom' : 'top';
    triggerSideFlip(nextSide);
  };

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div
        className={clsx(styles.diagramShell, isFullscreen && styles.fullscreenShell)}
        role="region"
        aria-label="Interactive PicoBoot v2 wiring diagram"
      >
        {/* Top control bar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <div className={styles.segmented} role="tablist" aria-label="GameCube motherboard model">
              {wiringData.boards.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={b.id === board.id}
                  className={clsx(
                    styles.segBtn,
                    b.id === board.id && styles.segBtnActive,
                  )}
                  onClick={() => handleSelectBoard(b.id)}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.toolbarRight}>
            {hasMultipleSides ? (
              <div className={styles.sideControlGroup}>
                <div className={styles.segmented} role="tablist" aria-label="Motherboard side">
                  {board.sides.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={s.id === currentSide.id}
                      className={clsx(
                        styles.segBtn,
                        s.id === currentSide.id && styles.segBtnActive,
                      )}
                      onClick={() => {
                        if (s.id !== currentSide.id) triggerSideFlip(s.id);
                      }}
                    >
                      <span>{s.label}</span>
                      <span className={styles.sideCount}>{s.points.length}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className={styles.flipBtn}
                  onClick={handleFlipToggle}
                  title="Flip motherboard over"
                >
                  <IconFlipHorizontal size={16} stroke={2} aria-hidden="true" />
                  <span>Flip</span>
                </button>
              </div>
            ) : (
              <span className={styles.singleSideBadge}>
                <IconLayersSubtract size={14} stroke={2} aria-hidden="true" />
                Top side only ({currentSide.points.length} wires)
              </span>
            )}
          </div>
        </div>

        {/* Main interactive workspace: Pico pinout + Zoomable Motherboard */}
        <div className={styles.workspace}>
          <PicoPanel
            signals={wiringData.signals}
            omittedSignals={board.omittedSignals}
            signalSideMap={signalSideMap}
            hasMultipleSides={hasMultipleSides}
            activeSignalId={activeSignalId}
            wireLengthNote={wiringData.wireLengthNote}
            onHoverSignal={setHoveredSignalId}
            onSelectSignal={(id) => handleSelectSignal(id, {fromBoard: false})}
          />

          <div className={styles.boardColumn}>
            <BoardViewport
              board={board}
              side={currentSide}
              signalsById={signalsById}
              activeSignalId={activeSignalId}
              selectedSignalId={selectedSignalId}
              focusRequest={focusRequest}
              isFlipping={isFlipping}
              isFullscreen={isFullscreen}
              onToggleFullscreen={() => setIsFullscreen((v) => !v)}
              onHoverSignal={setHoveredSignalId}
              onSelectSignal={(id) => handleSelectSignal(id, {fromBoard: true})}
            />

            {/* Contextual wire inspector bar */}
            <div className={styles.inspectorBar} aria-live="polite">
              {activePointInfo ? (
                <div className={styles.inspectorActive}>
                  <div className={styles.inspectorRow}>
                    <span
                      className={styles.inspectorPill}
                      style={{
                        backgroundColor: activePointInfo.signal.color,
                        color: activePointInfo.signal.textColor,
                      }}
                    >
                      {activePointInfo.signal.label}
                    </span>
                    <span className={styles.inspectorMeta}>
                      <strong>{activePointInfo.signal.signal}</strong> · Pico Pin{' '}
                      {activePointInfo.signal.picoPin} · {activePointInfo.side.label} (
                      {activePointInfo.side.silkscreen})
                    </span>
                  </div>
                  <div className={styles.inspectorDesc}>
                    {activePointInfo.point.location}
                  </div>
                </div>
              ) : (
                <div className={styles.inspectorIdle}>
                  <IconInfoCircle size={15} stroke={2} aria-hidden="true" />
                  <span>
                    {currentSide.points.some((p) => p.bridgeTo) ? (
                      <>
                        <strong>GND bridge:</strong> {board.bridgeNote} ·{' '}
                      </>
                    ) : (
                      <>
                        <strong>Bottom side (SIDE-B):</strong> Solder GP4 &amp; GP6 to U10 and GP2 (INT) to the via below C55 ·{' '}
                      </>
                    )}
                    Click any pin to focus, drag to pan, double-click or hold{' '}
                    <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + scroll to zoom.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated VSYS + Schottky diode guide */}
      <SchottkyDiodeGuide
        diode={wiringData.diode}
        isHighlighted={activeSignalId === 'vsys'}
        onFocusVsys={() => handleSelectSignal('vsys', {fromBoard: false})}
      />
    </div>
  );
}
