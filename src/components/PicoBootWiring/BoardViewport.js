import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  IconEye,
  IconEyeOff,
  IconFocus2,
  IconLayoutBoard,
  IconMaximize,
  IconMinimize,
  IconMinus,
  IconPlus,
} from '@tabler/icons-react';
import styles from './styles.module.css';

const BOARD_W = 1000;
const BOARD_H = 1333.33;
const MIN_VW = 110;
const MAX_VW = 1650;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function fitRegionToAspect(region, aspect) {
  const safeAspect = aspect > 0.2 ? aspect : 1.35;
  const regAspect = region.w / region.h;
  let vw;
  let vh;
  if (regAspect > safeAspect) {
    vw = region.w;
    vh = vw / safeAspect;
  } else {
    vh = region.h;
    vw = vh * safeAspect;
  }
  const cx = region.x + region.w / 2;
  const cy = region.y + region.h / 2;
  return {
    x: cx - vw / 2,
    y: cy - vh / 2,
    w: vw,
    h: vh,
  };
}

function fullBoardViewBox(aspect) {
  const pad = 40;
  return fitRegionToAspect(
    {x: -pad, y: -pad, w: BOARD_W + pad * 2, h: BOARD_H + pad * 2},
    aspect,
  );
}

function clampViewBox(vb) {
  const w = clamp(vb.w, MIN_VW, MAX_VW);
  const ratio = vb.h / vb.w;
  const h = w * ratio;
  const marginX = Math.min(w * 0.72, BOARD_W * 0.85);
  const marginY = Math.min(h * 0.72, BOARD_H * 0.85);
  const minX = -marginX;
  const maxX = BOARD_W - w + marginX;
  const minY = -marginY;
  const maxY = BOARD_H - h + marginY;
  return {
    x: minX <= maxX ? clamp(vb.x, minX, maxX) : (BOARD_W - w) / 2,
    y: minY <= maxY ? clamp(vb.y, minY, maxY) : (BOARD_H - h) / 2,
    w,
    h,
  };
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

function CalloutPin({
  point,
  signal,
  scale,
  isHighlighted,
  isDimmed,
  showLabels,
  onHover,
  onSelect,
}) {
  const {cx, cy, pillW, pillH} = getCalloutGeometry(point.dir, signal.label);
  const tipOffset = 3.2;
  const len = Math.hypot(cx, cy) || 1;
  const ux = cx / len;
  const uy = cy / len;
  const px = -uy;
  const py = ux;

  // Pointer triangle connects exact pad edge to pill center
  const tipX = ux * tipOffset;
  const tipY = uy * tipOffset;
  const baseDist = Math.max(8, len - pillH * 0.25);
  const spread = 6.5;
  const bx1 = ux * baseDist + px * spread;
  const by1 = uy * baseDist + py * spread;
  const bx2 = ux * baseDist - px * spread;
  const by2 = uy * baseDist - py * spread;

  const activeBoost = isHighlighted ? 1.12 : 1;
  const finalScale = scale * activeBoost;

  return (
    <g
      className={clsx(
        styles.calloutGroup,
        isHighlighted && styles.calloutActive,
        isDimmed && styles.calloutDimmed,
      )}
      onMouseEnter={() => onHover(signal.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(signal.id)}
      onBlur={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(signal.id);
      }}
      role="button"
      tabIndex={0}
      aria-label={`${signal.label} (${signal.signal}): ${point.location}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(signal.id);
        }
      }}
    >
      {/* GND bridge bar in real board coordinates */}
      {point.bridgeTo && (
        <g className={styles.bridge}>
          <line
            x1={point.x}
            y1={point.y}
            x2={point.bridgeTo.x}
            y2={point.bridgeTo.y}
            stroke="#000000"
            strokeWidth={7.5}
            strokeLinecap="round"
          />
          <line
            x1={point.x}
            y1={point.y}
            x2={point.bridgeTo.x}
            y2={point.bridgeTo.y}
            stroke="#ffffff"
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Exact solder-pad reticle in board space */}
      <g transform={`translate(${point.x}, ${point.y})`}>
        {isHighlighted && (
          <circle
            r={9.5 * finalScale}
            fill="none"
            stroke="#ffffff"
            strokeWidth={2 * finalScale}
            className={styles.pulseRing}
          />
        )}
        <circle
          r={4.2 * Math.min(finalScale, 1.3)}
          fill="rgba(255,255,255,0.22)"
          stroke={signal.color}
          strokeWidth={1.8 * Math.min(finalScale, 1.3)}
        />
        <circle
          r={1.5 * Math.min(finalScale, 1.3)}
          fill="#ffffff"
          stroke="#000000"
          strokeWidth={0.5 * Math.min(finalScale, 1.3)}
        />

        {showLabels && (
          <g transform={`scale(${finalScale})`}>
            {/* Subtle drop shadow behind teardrop */}
            <g className={styles.calloutShadow}>
              <polygon
                points={`${tipX},${tipY} ${bx1},${by1} ${bx2},${by2}`}
                fill={signal.color}
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <rect
                x={cx - pillW / 2}
                y={cy - pillH / 2}
                width={pillW}
                height={pillH}
                rx={pillH / 2}
                fill={signal.color}
                stroke="#ffffff"
                strokeWidth="1.6"
              />
              {/* Fill seam between triangle and pill */}
              <polygon
                points={`${tipX},${tipY} ${bx1},${by1} ${bx2},${by2}`}
                fill={signal.color}
              />
              <rect
                x={cx - pillW / 2 + 0.8}
                y={cy - pillH / 2 + 0.8}
                width={pillW - 1.6}
                height={pillH - 1.6}
                rx={(pillH - 1.6) / 2}
                fill={signal.color}
              />
            </g>
            <text
              x={cx}
              y={cy + 0.6}
              textAnchor="middle"
              dominantBaseline="central"
              fill={signal.textColor}
              fontSize={signal.label.length > 4 ? '10.5' : '11.5'}
              fontWeight="700"
              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
              style={{pointerEvents: 'none', userSelect: 'none'}}
            >
              {signal.label}
            </text>
          </g>
        )}
      </g>
    </g>
  );
}

export default function BoardViewport({
  board,
  side,
  signalsById,
  activeSignalId,
  selectedSignalId,
  focusRequest,
  isFlipping,
  isFullscreen,
  onToggleFullscreen,
  onHoverSignal,
  onSelectSignal,
}) {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const animRef = useRef(null);
  const pointersRef = useRef(new Map());
  const dragRef = useRef(null);
  const pinchRef = useRef(null);

  const [aspect, setAspect] = useState(1.38);
  const [viewBox, setViewBox] = useState(() =>
    fitRegionToAspect(side.defaultRegion, 1.38),
  );
  const [showLabels, setShowLabels] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const imageUrl = useBaseUrl(side.image);

  const stopAnim = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  const animateTo = useCallback(
    (target, duration = 300) => {
      stopAnim();
      const clampedTarget = clampViewBox(target);
      const startTime = performance.now();
      let startVb = null;

      setViewBox((current) => {
        startVb = current;
        return current;
      });

      const step = (now) => {
        if (!startVb) {
          animRef.current = requestAnimationFrame(step);
          return;
        }
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setViewBox({
          x: startVb.x + (clampedTarget.x - startVb.x) * eased,
          y: startVb.y + (clampedTarget.y - startVb.y) * eased,
          w: startVb.w + (clampedTarget.w - startVb.w) * eased,
          h: startVb.h + (clampedTarget.h - startVb.h) * eased,
        });
        if (t < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          animRef.current = null;
        }
      };
      animRef.current = requestAnimationFrame(step);
    },
    [stopAnim],
  );

  // Track container aspect ratio cleanly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nextAspect = rect.width / rect.height;
        setAspect(nextAspect);
        setViewBox((prev) => {
          const cx = prev.x + prev.w / 2;
          const cy = prev.y + prev.h / 2;
          const nextH = prev.w / nextAspect;
          return clampViewBox({
            x: cx - prev.w / 2,
            y: cy - nextH / 2,
            w: prev.w,
            h: nextH,
          });
        });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen]);

  // Reset to the side's wiring area whenever board or side changes
  const prevBoardSideRef = useRef(`${board.id}:${side.id}`);
  useEffect(() => {
    const key = `${board.id}:${side.id}`;
    if (prevBoardSideRef.current !== key) {
      prevBoardSideRef.current = key;
      stopAnim();
      setViewBox(fitRegionToAspect(side.defaultRegion, aspect));
    }
  }, [board.id, side.id, side.defaultRegion, aspect, stopAnim]);

  // Handle explicit focus requests (e.g. clicking a pin on the Pico)
  useEffect(() => {
    if (!focusRequest || !focusRequest.signalId) return;
    const pt = side.points.find((p) => p.signalId === focusRequest.signalId);
    if (!pt) return;
    const targetW = 240;
    const targetH = targetW / aspect;
    animateTo(
      {
        x: pt.x - targetW / 2,
        y: pt.y - targetH / 2,
        w: targetW,
        h: targetH,
      },
      340,
    );
  }, [focusRequest, side.points, aspect, animateTo]);

  useEffect(() => () => stopAnim(), [stopAnim]);

  const zoomAtPoint = useCallback(
    (factor, clientX, clientY) => {
      stopAnim();
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const relX =
        clientX != null ? (clientX - rect.left) / rect.width : 0.5;
      const relY =
        clientY != null ? (clientY - rect.top) / rect.height : 0.5;

      setViewBox((prev) => {
        const nextW = clamp(prev.w * factor, MIN_VW, MAX_VW);
        const nextH = nextW / (rect.width / rect.height);
        const anchorX = prev.x + relX * prev.w;
        const anchorY = prev.y + relY * prev.h;
        return clampViewBox({
          x: anchorX - relX * nextW,
          y: anchorY - relY * nextH,
          w: nextW,
          h: nextH,
        });
      });
    },
    [stopAnim],
  );

  // Wheel zoom: always active in fullscreen, or with Ctrl/Meta/Alt inline so page scroll stays natural
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (!isFullscreen && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.15 : 1 / 1.15;
      zoomAtPoint(factor, e.clientX, e.clientY);
    };
    el.addEventListener('wheel', onWheel, {passive: false});
    return () => el.removeEventListener('wheel', onWheel);
  }, [isFullscreen, zoomAtPoint]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    // Let clicks on callout buttons handle themselves unless dragging
    if (e.target.closest('button')) return;
    stopAnim();
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});

    if (pointersRef.current.size === 1) {
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        startVb: viewBox,
      };
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchRef.current = {
        startDist: Math.max(dist, 1),
        startVb: viewBox,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      dragRef.current = null;
    }
  };

  const handlePointerMove = (e) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();

    if (pointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const scale = pinchRef.current.startDist / Math.max(dist, 1);
      const {startVb, midX, midY} = pinchRef.current;
      const relX = (midX - rect.left) / rect.width;
      const relY = (midY - rect.top) / rect.height;
      const nextW = clamp(startVb.w * scale, MIN_VW, MAX_VW);
      const nextH = nextW / (rect.width / rect.height);
      const anchorX = startVb.x + relX * startVb.w;
      const anchorY = startVb.y + relY * startVb.h;
      setViewBox(
        clampViewBox({
          x: anchorX - relX * nextW,
          y: anchorY - relY * nextH,
          w: nextW,
          h: nextH,
        }),
      );
      return;
    }

    if (dragRef.current) {
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      if (!dragRef.current.moved && Math.hypot(dx, dy) > 4) {
        dragRef.current.moved = true;
        setIsDragging(true);
      }
      if (dragRef.current.moved) {
        const {startVb} = dragRef.current;
        const svgDx = (dx / rect.width) * startVb.w;
        const svgDy = (dy / rect.height) * startVb.h;
        setViewBox(
          clampViewBox({
            x: startVb.x - svgDx,
            y: startVb.y - svgDy,
            w: startVb.w,
            h: startVb.h,
          }),
        );
      }
    }
  };

  const handlePointerUp = (e) => {
    const wasDragging = dragRef.current?.moved;
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      dragRef.current = null;
      setIsDragging(false);
      // Clicking bare board clears locked selection
      if (!wasDragging && !e.target.closest(`.${styles.calloutGroup}`)) {
        if (selectedSignalId) {
          onSelectSignal(null);
        }
      }
    }
  };

  const handleDoubleClick = (e) => {
    if (e.target.closest(`.${styles.calloutGroup}`)) return;
    zoomAtPoint(1 / 1.75, e.clientX, e.clientY);
  };

  // Clicking on minimap pans smoothly to that point
  const handleMinimapClick = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * BOARD_W;
    const clickY = ((e.clientY - rect.top) / rect.height) * BOARD_H;
    animateTo(
      {
        x: clickX - viewBox.w / 2,
        y: clickY - viewBox.h / 2,
        w: viewBox.w,
        h: viewBox.h,
      },
      220,
    );
  };

  const zoomPercent = useMemo(() => {
    const baseW = fullBoardViewBox(aspect).w;
    return Math.round((baseW / viewBox.w) * 100);
  }, [aspect, viewBox.w]);

  const markerScale = clamp(viewBox.w / 460, 0.28, 2.05);
  const showMinimap = viewBox.w < BOARD_W * 0.92;

  return (
    <div
      ref={containerRef}
      className={clsx(
        styles.viewport,
        isDragging && styles.viewportDragging,
        isFlipping && styles.viewportFlipping,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={handleDoubleClick}
    >
      {/* Top-left side badge */}
      <div className={styles.sideBadge} aria-live="polite">
        <span className={styles.sideBadgeModel}>{board.name}</span>
        <span className={styles.sideBadgeDivider}>·</span>
        <span>
          {side.label} ({side.silkscreen})
        </span>
      </div>

      {/* Main SVG viewport */}
      <svg
        ref={svgRef}
        className={styles.boardSvg}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${board.name} ${side.label} motherboard wiring view`}
      >
        <image
          href={imageUrl}
          x="0"
          y="0"
          width={BOARD_W}
          height={BOARD_H}
          preserveAspectRatio="none"
        />

        {side.points.map((pt) => {
          const signal = signalsById[pt.signalId];
          if (!signal) return null;
          const isHighlighted = activeSignalId === signal.id;
          const isDimmed = Boolean(activeSignalId && !isHighlighted);
          return (
            <CalloutPin
              key={`${side.id}-${pt.signalId}`}
              point={pt}
              signal={signal}
              scale={markerScale}
              isHighlighted={isHighlighted}
              isDimmed={isDimmed}
              showLabels={showLabels}
              onHover={onHoverSignal}
              onSelect={onSelectSignal}
            />
          );
        })}
      </svg>

      {/* Interactive mini-map when zoomed in */}
      {showMinimap && (
        <div
          className={styles.minimap}
          onClick={handleMinimapClick}
          onPointerDown={(e) => e.stopPropagation()}
          title="Click anywhere on the board to jump there"
        >
          <svg
            viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
            className={styles.minimapSvg}
          >
            <image
              href={imageUrl}
              x="0"
              y="0"
              width={BOARD_W}
              height={BOARD_H}
              preserveAspectRatio="none"
            />
            {side.points.map((pt) => {
              const signal = signalsById[pt.signalId];
              if (!signal) return null;
              return (
                <circle
                  key={pt.signalId}
                  cx={pt.x}
                  cy={pt.y}
                  r="24"
                  fill={signal.color}
                  stroke="#ffffff"
                  strokeWidth="8"
                />
              );
            })}
            <rect
              x={clamp(viewBox.x, 0, BOARD_W)}
              y={clamp(viewBox.y, 0, BOARD_H)}
              width={Math.min(viewBox.w, BOARD_W)}
              height={Math.min(viewBox.h, BOARD_H)}
              fill="rgba(229, 95, 164, 0.14)"
              stroke="#e55fa4"
              strokeWidth="18"
              rx="10"
            />
          </svg>
          <span className={styles.minimapLabel}>{side.label.toUpperCase()}</span>
        </div>
      )}

      {/* Floating bottom-right zoom & view toolbar */}
      <div
        className={styles.zoomBar}
        onPointerDown={(e) => e.stopPropagation()}
        onDoubleClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.iconBtn}
          onClick={() => zoomAtPoint(1 / 1.35)}
          title="Zoom in"
          aria-label="Zoom in"
        >
          <IconPlus size={16} stroke={2.2} />
        </button>
        <span className={styles.zoomReadout} title="Current zoom level">
          {zoomPercent}%
        </span>
        <button
          type="button"
          className={styles.iconBtn}
          onClick={() => zoomAtPoint(1.35)}
          title="Zoom out"
          aria-label="Zoom out"
        >
          <IconMinus size={16} stroke={2.2} />
        </button>

        <span className={styles.zoomDivider} />

        <button
          type="button"
          className={styles.textBtn}
          onClick={() => animateTo(fitRegionToAspect(side.defaultRegion, aspect))}
          title="Focus on wiring area"
        >
          <IconFocus2 size={15} stroke={2} />
          <span>Wiring</span>
        </button>
        <button
          type="button"
          className={styles.textBtn}
          onClick={() => animateTo(fullBoardViewBox(aspect))}
          title="Show full motherboard"
        >
          <IconLayoutBoard size={15} stroke={2} />
          <span>Full</span>
        </button>

        <span className={styles.zoomDivider} />

        <button
          type="button"
          className={clsx(styles.iconBtn, !showLabels && styles.iconBtnActive)}
          onClick={() => setShowLabels((v) => !v)}
          title={showLabels ? 'Hide pin labels to inspect bare pads' : 'Show pin labels'}
          aria-label={showLabels ? 'Hide pin labels' : 'Show pin labels'}
        >
          {showLabels ? <IconEye size={16} stroke={2} /> : <IconEyeOff size={16} stroke={2} />}
        </button>
        <button
          type="button"
          className={styles.iconBtn}
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen'}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        >
          {isFullscreen ? (
            <IconMinimize size={16} stroke={2} />
          ) : (
            <IconMaximize size={16} stroke={2} />
          )}
        </button>
      </div>
    </div>
  );
}
