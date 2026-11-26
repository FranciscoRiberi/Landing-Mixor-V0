// A repeating wire section keeps the bulbs connected at every viewport width.
function lightStrand() {
  const bulbs = [
    [14, 5.6, -12, 'warm'],
    [48, 8.4, -7, 'red'],
    [82, 9.8, -2, 'warm'],
    [118, 9.8, 4, 'green'],
    [152, 8.4, 8, 'warm'],
    [186, 5.6, 12, 'red'],
  ];
  const lamps = bulbs.map(([x, y, angle, tone], index) => `
    <g transform="translate(${x} ${y}) rotate(${angle})">
      <path d="M0 0v4" stroke="#5b4633" stroke-width="1.4"/>
      <rect x="-2.7" y="3" width="5.4" height="3.2" rx=".7" fill="#594531"/>
      <g class="bulb bulb-${tone}" style="--phase:${-index * .83}s">
        <ellipse cx="0" cy="10" rx="3.4" ry="5"/>
        <ellipse class="filament" cx="-.65" cy="9" rx=".8" ry="2.1"/>
      </g>
    </g>`).join('');
  return `<svg class="light-strand" width="200" height="30" viewBox="0 0 200 30" fill="none" focusable="false">
    <path d="M0 4Q100 16 200 4" stroke="#775d3f" stroke-width="1.2"/>${lamps}
  </svg>`;
}

export function garland() {
  return `<div class="garland" aria-hidden="true">${lightStrand().repeat(14)}</div>`;
}

// Generate positions once at build time. The browser only animates transforms.
export function snowfall() {
  const flakes = Array.from({length: 34}, (_, i) => {
    const left = (i * 37.319 + 2.4) % 100;
    const size = i % 7 === 0 ? 10 : 2 + i % 4;
    const duration = 11 + (i * 3.3) % 13;
    const delay = -duration * ((i * .2783 + .17) % 1);
    const drift = -30 + (i * 17) % 82;
    const style = `--x:${left.toFixed(2)}%;--size:${size}px;--fall:${duration.toFixed(2)}s;--start:${delay.toFixed(2)}s;--drift:${drift}px`;
    return `<i class="flake ${i % 7 === 0 ? 'ice-crystal' : ''}" style="${style}"></i>`;
  });
  return `<div class="snowfall" aria-hidden="true">${flakes.join('')}</div>`;
}
