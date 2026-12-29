// Gráfica de verano dibujada en SVG. Ocupa el lugar que en Navidad tenían la guirnalda, las esferas y los regalos.

const RED = '#d9202e';
const CREAM = '#fff3df';
const BLUE = '#0b62b3';
const SUN = '#ffcf24';

/** Volado de sombrilla que cuelga del encabezado. El patrón se repite a cualquier ancho. */
export function awning() {
  return `<div class="awning" aria-hidden="true"><svg width="100%" height="30" focusable="false">
    <defs>
      <pattern id="toldo" width="68" height="30" patternUnits="userSpaceOnUse">
        <path d="M0 0h34v14a17 13 0 0 1-34 0Z" fill="${RED}"/>
        <path d="M34 0h34v14a17 13 0 0 1-34 0Z" fill="${CREAM}"/>
      </pattern>
      <linearGradient id="toldo-sombra" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#40060c" stop-opacity=".3"/><stop offset=".4" stop-color="#40060c" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="30" fill="url(#toldo)"/><rect width="100%" height="14" fill="url(#toldo-sombra)"/>
  </svg></div>`;
}

const point = (angle, r = 50) => [50 + r * Math.cos(angle), 50 + r * Math.sin(angle)].map(n => n.toFixed(2));

/** Gajos que nacen de un polo corrido del centro, para que la pelota tenga volumen. */
function ballShape(id, colors = [RED, CREAM, BLUE, CREAM, SUN, CREAM]) {
  const pole = [37, 33];
  const seam = i => {
    const angle = i * Math.PI / 3 + .35;
    const [x, y] = point(angle);
    const [cx, cy] = point(angle - .5, 30);
    return { x, y, cx, cy };
  };
  const wedges = colors.map((color, i) => {
    const a = seam(i), b = seam(i + 1);
    return `<path d="M${pole} Q${a.cx} ${a.cy} ${a.x} ${a.y} A50 50 0 0 1 ${b.x} ${b.y} Q${b.cx} ${b.cy} ${pole}Z" fill="${color}"/>`;
  }).join('');
  return `<defs><radialGradient id="${id}" cx=".34" cy=".28" r=".85"><stop offset=".45" stop-color="#062746" stop-opacity="0"/><stop offset="1" stop-color="#062746" stop-opacity=".42"/></radialGradient></defs>
    ${wedges}<circle cx="${pole[0]}" cy="${pole[1]}" r="6" fill="${CREAM}"/><circle cx="50" cy="50" r="50" fill="url(#${id})"/>`;
}

/** Los colores se eligen para que ningún gajo se pierda contra el fondo de la sección. */
export function beachBall(cls, colors) {
  return `<svg class="ball ${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${ballShape(`sombra-${cls}`, colors.map(c => ({ red: RED, cream: CREAM, blue: BLUE, sun: SUN })[c]))}</svg>`;
}

/** Sombrilla clavada en la arena con una pelota al lado. Acompaña al formulario. */
export function beachScene() {
  const top = [160, 22];
  const edge = [40, 80, 120, 160, 200, 240, 280];
  const y = x => 104 - 10 * Math.sin((x - 40) / 240 * Math.PI);
  const panels = edge.slice(0, -1).map((x, i) => {
    const n = edge[i + 1];
    const c = v => 160 + (v - 160) * .86;
    return `<path d="M${top} Q${c(x)} ${40 + Math.abs(x - 160) * .1} ${x} ${y(x)} Q${(x + n) / 2} ${y((x + n) / 2) + 13} ${n} ${y(n)} Q${c(n)} ${40 + Math.abs(n - 160) * .1} ${top}Z" fill="${i % 2 ? CREAM : RED}"/>`;
  }).join('');
  return `<svg class="beach-scene" viewBox="0 0 340 220" aria-hidden="true" focusable="false">
    <path d="M0 220q30-26 92-24 62-14 124-3 74-6 124 27Z" fill="#f3d49a"/>
    <path d="M104 205q56-13 120 1-58 12-120-1Z" fill="#d9ab62" opacity=".55"/>
    <g transform="rotate(-9 160 200)"><path d="M160 20v184" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/>${panels}<circle cx="160" cy="19" r="5" fill="${SUN}"/></g>
    <g transform="translate(232 150) scale(.54)">${ballShape('pelota-playa')}</g>
  </svg>`;
}

/** Tres olas que corren a distinta velocidad sobre el pie de página. */
export function waves() {
  const wave = (h, a) => {
    let d = `M0 ${h}`;
    for (let x = 0; x < 2880; x += 240) d += `q60 ${-a} 120 0t120 0`;
    return `${d}V90H0Z`;
  };
  return `<div class="waves" aria-hidden="true"><svg viewBox="0 0 2880 90" preserveAspectRatio="none" focusable="false">
    <path class="wave wave-back" d="${wave(30, 22)}"/><path class="wave wave-mid" d="${wave(46, 19)}"/><path class="wave wave-front" d="${wave(64, 17)}"/>
  </svg></div>`;
}
