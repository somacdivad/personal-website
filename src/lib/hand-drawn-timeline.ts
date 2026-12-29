function createVariation(key: string) {
  let seed = 2166136261;
  for (const character of key) seed = Math.imul(seed ^ character.codePointAt(0)!, 16777619) >>> 0;
  function variation() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  return (center: number, range: number) => (center + (variation() - .5) * range).toFixed(1);
}

function mask(width: number, height: number, marks: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${marks}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function strokePath(path: string, stroke: number) {
  return `<path d="${path}" fill="none" stroke="black" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
}

// A stable seed gives each timeline point its own strokes, identical on every build.
export function timelineStyle(key: string) {
  const vary = createVariation(key);
  // Both ends of the line are vertical at the same x, so neighbouring segments join.
  const line = `M6 0 C6 ${vary(18, 8)} ${vary(6, 4)} ${vary(34, 8)} ${vary(6, 3)} ${vary(54, 8)} S${vary(6, 4)} ${vary(96, 10)} ${vary(6, 3)} ${vary(112, 8)} S6 ${vary(142, 8)} 6 160`;
  const tick = `M2 ${vary(4, 2)} C7 ${vary(4, 3)} 13 ${vary(4, 3)} 18 ${vary(4, 2)}`;
  return `--timeline-line: ${mask(12, 160, strokePath(line, 2))}; --timeline-tick: ${mask(20, 8, strokePath(tick, 2.6))}; --timeline-tick-angle: ${vary(0, 8)}deg`;
}

export function horizontalRuleMask(key: string) {
  const vary = createVariation(key);
  const path = `M0 6 C${vary(18, 8)} 6 ${vary(34, 8)} ${vary(6, 4)} ${vary(54, 8)} ${vary(6, 3)} S${vary(96, 10)} ${vary(6, 4)} ${vary(112, 8)} ${vary(6, 3)} S${vary(142, 8)} 6 160 6`;
  return mask(160, 12, strokePath(path, 2));
}
