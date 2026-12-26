/**
 * Button Liquid Glass Distortion Effect
 * Menambahkan efek distorsi SVG ke semua button dengan class .btn-glass
 * Hanya aktif di browser Chromium
 */

interface FilterCache {
  filter: SVGFilterElement;
  map: SVGFEImageElement;
  canvas: HTMLCanvasElement;
  size: string;
}

const filterCache = new Map<string, FilterCache>();
const SCALE = 30;
const BEZEL = 14;
const BLUR = 2;

// Cek apakah browser Chromium
const isChromium = /Chrome/.test(navigator.userAgent);

function getSizeKey(w: number, h: number): string {
  return `${w}x${h}`;
}

function createFilter(w: number, h: number): FilterCache {
  const sizeKey = getSizeKey(w, h);
  
  // Return cached filter jika sudah ada
  if (filterCache.has(sizeKey)) {
    return filterCache.get(sizeKey)!;
  }

  // Buat filter SVG baru
  const svg = document.getElementById('btn-distortion-filters') as SVGSVGElement;
  if (!svg) return null as any;

  const filterId = `btn-glass-filter-${sizeKey}`;
  
  const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  filter.id = filterId;
  filter.setAttribute('x', '0');
  filter.setAttribute('y', '0');
  filter.setAttribute('width', '100%');
  filter.setAttribute('height', '100%');
  filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
  filter.setAttribute('color-interpolation-filters', 'sRGB');

  const feImage = document.createElementNS('http://www.w3.org/2000/svg', 'feImage');
  feImage.id = `btn-glass-map-${sizeKey}`;
  feImage.setAttribute('x', '0');
  feImage.setAttribute('y', '0');
  feImage.setAttribute('preserveAspectRatio', 'none');
  feImage.setAttribute('result', 'map');

  const feDisplacement = document.createElementNS('http://www.w3.org/2000/svg', 'feDisplacementMap');
  feDisplacement.setAttribute('in', 'SourceGraphic');
  feDisplacement.setAttribute('in2', 'map');
  feDisplacement.setAttribute('scale', String(SCALE));
  feDisplacement.setAttribute('xChannelSelector', 'R');
  feDisplacement.setAttribute('yChannelSelector', 'G');

  filter.appendChild(feImage);
  filter.appendChild(feDisplacement);
  svg.appendChild(filter);

  // Buat canvas untuk displacement map
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;

  const cache: FilterCache = { filter, map: feImage, canvas, size: sizeKey };
  filterCache.set(sizeKey, cache);

  return cache;
}

function drawDisplacementMap(canvas: HTMLCanvasElement, w: number, h: number): string {
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const r = h / 2;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const qx = Math.sign(px) * Math.max(Math.abs(px) - (w / 2 - r), 0);
      const qy = y + 0.5 - h / 2;
      const dist = Math.hypot(qx, qy);
      const t = Math.min(Math.max(1 - (r - dist) / BEZEL, 0), 1);
      const bend = t * t;
      const i = (y * w + x) * 4;

      img.data[i] = 128 - (dist ? qx / dist : 0) * bend * 127;
      img.data[i + 1] = 128 - (dist ? qy / dist : 0) * bend * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function applyDistortion(button: HTMLElement) {
  if (!isChromium) {
    // Fallback: pakai blur biasa
    const style = getComputedStyle(button);
    if (!style.backdropFilter || style.backdropFilter === 'none') {
      button.style.backdropFilter = `blur(${BLUR}px)`;
    }
    return;
  }

  const w = button.offsetWidth;
  const h = button.offsetHeight;
  
  if (!w || !h) return;

  const sizeKey = getSizeKey(w, h);
  let cache = filterCache.get(sizeKey);

  if (!cache) {
    cache = createFilter(w, h);
    if (!cache) return;
  }

  // Update displacement map
  const dataUrl = drawDisplacementMap(cache.canvas, w, h);
  cache.map.setAttribute('width', String(w));
  cache.map.setAttribute('height', String(h));
  cache.map.setAttribute('href', dataUrl);

  // Apply filter ke button
  button.style.backdropFilter = `url(#${cache.filter.id}) blur(${BLUR}px) saturate(160%)`;
}

function observeButton(button: HTMLElement) {
  // Apply initial distortion
  applyDistortion(button);

  // Observe resize
  const resizeObserver = new ResizeObserver(() => {
    applyDistortion(button);
  });
  resizeObserver.observe(button);
}

export function initButtonDistortion() {
  if (typeof window === 'undefined') return;

  // Buat container SVG untuk filters jika belum ada
  let svg = document.getElementById('btn-distortion-filters') as SVGSVGElement;
  if (!svg) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'btn-distortion-filters';
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    document.body.insertBefore(svg, document.body.firstChild);
  }

  // Apply ke semua button yang ada
  const buttons = document.querySelectorAll<HTMLElement>('.btn-glass');
  buttons.forEach(observeButton);

  // Observer untuk button yang muncul belakangan (React, modal, etc)
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const element = node as HTMLElement;
          
          // Cek element itu sendiri
          if (element.classList && element.classList.contains('btn-glass')) {
            observeButton(element);
          }
          
          // Cek children
          if (element.querySelectorAll) {
            const childButtons = element.querySelectorAll<HTMLElement>('.btn-glass');
            childButtons.forEach(observeButton);
          }
        }
      });
    });
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

// Auto-init jika dipanggil di browser
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initButtonDistortion);
  } else {
    initButtonDistortion();
  }

  // Re-init setelah navigation (Astro view transitions)
  document.addEventListener('astro:page-load', initButtonDistortion);
}
