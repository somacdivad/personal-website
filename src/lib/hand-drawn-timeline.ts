// A stable seed gives each timeline point its own strokes, identical on every build.
export function timelineStyle(key: string) {
  let seed = 2166136261;
  for (const character of key) seed = Math.imul(seed ^ character.codePointAt(0)!, 16777619) >>> 0;
  function variation() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const vary = (center: number, range: number) => (center + (variation() - .5) * range).toFixed(1);
  const mask = (width: number, height: number, path: string, stroke: number) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="black" stroke-width="${stroke}" stroke-linecap="round"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };
  // Both ends of the line are vertical at the same x, so neighbouring segments join.
  const line = `M6 0 C6 ${vary(18, 8)} ${vary(6, 4)} ${vary(34, 8)} ${vary(6, 3)} ${vary(54, 8)} S${vary(6, 4)} ${vary(96, 10)} ${vary(6, 3)} ${vary(112, 8)} S6 ${vary(142, 8)} 6 160`;
  const tick = `M2 ${vary(4, 2)} C7 ${vary(4, 3)} 13 ${vary(4, 3)} 18 ${vary(4, 2)}`;
  return `--timeline-line: ${mask(12, 160, line, 2)}; --timeline-tick: ${mask(20, 8, tick, 2.6)}; --timeline-tick-angle: ${vary(0, 8)}deg`;
}
