/**
 * The menu-bar ribbon, drawn the way Nervi.app draws it: a port of
 * `nervi-surface-core/src/ribbon.rs` (weights, length) and
 * `nervi-macos-surface/src/ribbon.rs` (stops, pulse, shimmer, raster) with
 * the motion style "Full": every run breathes at its status' pace and a light
 * glides along the strip every 1.8 s. Width changes ease over 280 ms.
 */

export type StatusClass =
  | "problem" | "attention" | "waiting" | "running" | "monitor" | "success" | "inactive";

type Rgb = [number, number, number];
type Stop = [number, Rgb];

// The app's dark palette (snapshot tokens.json, `status.dark`).
const DARK: Record<StatusClass, Rgb> = {
  problem: [0xff, 0x43, 0x38],
  attention: [0xff, 0xa3, 0x14],
  waiting: [0x93, 0x93, 0x97],
  running: [0x14, 0x89, 0xff],
  monitor: [0xc2, 0x61, 0xf3],
  success: [0x38, 0xd3, 0x5f],
  inactive: [0x93, 0x93, 0x97],
};
const WHITE: Rgb = [255, 255, 255];

const WIDTH_TRANSITION = 0.28;
const IDLE_WIDTH = 22;
const ACTIVE_SLOT = 120;
const SHIMMER_PERIOD = 1.8;
const MAX_BLEND = 0.045;
const NEIGHBOR_BLEND = 0.28;
const IDLE_OPACITY = 0.55;
const LENGTH_SCALE = 1.6;
const THICKNESS = 7;
const MIN_HIGH = 0.12;
const MIN_SUCCESS = 0.1;

const PULSE: Partial<Record<StatusClass, [number, number]>> = {
  problem: [0.9, 0.18],
  attention: [1.4, 0.16],
  waiting: [2.2, 0.12],
  running: [2.2, 0.12],
  monitor: [2.8, 0.1],
};

interface Run { cls: StatusClass; weight: number; }

const blend = (a: Rgb, b: Rgb, t: number): Rgb =>
  [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as Rgb;

/** Neighbouring jobs of one status merge into one band. */
function merged(statuses: StatusClass[]): [StatusClass, number][] {
  const runs: [StatusClass, number][] = [];
  for (const s of statuses) {
    const last = runs[runs.length - 1];
    if (last && last[0] === s) last[1] += 1;
    else runs.push([s, 1]);
  }
  return runs;
}

/** Loud statuses reserve a floor; the quiet ones share the rest. */
function weighted(runs: [StatusClass, number][]): Run[] {
  if (!runs.length) return [];
  const total = Math.max(1, runs.reduce((n, [, c]) => n + c, 0));
  let reserved = 0;
  let free = 0;
  const weights = runs.map(([cls, count]) => {
    const share = count / total;
    if (cls === "problem" || cls === "attention") { const w = Math.max(share, MIN_HIGH); reserved += w; return w; }
    if (cls === "success") { const w = Math.max(share, MIN_SUCCESS); reserved += w; return w; }
    free += count;
    return -1;
  });
  const budget = Math.max(1 - reserved, 0.0001);
  const filled = weights.map((w, i) => (w >= 0 ? w : free > 0 ? (runs[i][1] / free) * budget : 0));
  const sum = filled.reduce((a, b) => a + b, 0);
  return runs.map(([cls], i) => ({ cls, weight: sum > 0 ? filled[i] / sum : 0 }));
}

function lengthFactor(active: number): number {
  if (active <= 0) return 0;
  const table = [0, 0.18, 0.32, 0.44, 0.54, 0.62, 0.72, 0.72, 0.82, 0.82, 0.9, 0.9, 0.9];
  if (active <= 12) return table[active];
  return Math.min(1, 0.9 + 0.1 * Math.min(1, (active - 12) / 20));
}

const targetWidth = (total: number): number =>
  total === 0
    ? Math.max(14, Math.round(IDLE_WIDTH * LENGTH_SCALE))
    : Math.round(Math.min(ACTIVE_SLOT, Math.max(16, (28 + 72 * lengthFactor(total)) * LENGTH_SCALE)));

function sample(stops: Stop[], x: number): Rgb {
  for (let i = 0; i < stops.length - 1; i++) {
    const [l, from] = stops[i];
    const [r, to] = stops[i + 1];
    if (x <= r && l < r) return blend(from, to, (x - l) / (r - l));
  }
  return stops[stops.length - 1][1];
}

function withShimmer(stops: Stop[], elapsed: number, width: number): Stop[] {
  const center = -0.35 + 1.7 * ((elapsed % SHIMMER_PERIOD) / SHIMMER_PERIOD);
  const reach = Math.max(0.24, 10 / width);
  const profile: [number, number][] = ([[-1, 0], [-0.36, 0.4], [0, 1], [0.36, 0.4], [1, 0]] as [number, number][])
    .map(([o, k]) => [center + o * reach, k]);
  const peak = 0.2; // dark
  const points = [...new Set([...stops.map((s) => s[0]), ...profile.map((p) => p[0]).filter((x) => x > 0 && x < 1)])]
    .sort((a, b) => a - b);
  return points.map((x) => {
    let k = 0;
    for (let i = 0; i < profile.length - 1; i++) {
      const [l, lo] = profile[i];
      const [r, hi] = profile[i + 1];
      if (x >= l && x <= r) { k = lo + ((hi - lo) * (x - l)) / (r - l); break; }
    }
    return [x, blend(sample(stops, x), WHITE, peak * k)];
  });
}

export class Ribbon {
  private runs: Run[] = [];
  private total = 0;
  private fromWidth = targetWidth(0);
  private changed = 0;
  private readonly clock = performance.now() / 1000;

  constructor(private readonly motion: boolean) {}

  /** The jobs, left to right, by status. */
  set(statuses: StatusClass[], now = performance.now() / 1000): void {
    const total = statuses.length;
    if (total !== this.total) {
      this.fromWidth = this.width(now);
      this.changed = now;
      this.total = total;
    }
    this.runs = weighted(merged(statuses));
  }

  width(now: number): number {
    const target = targetWidth(this.total);
    if (!this.motion) return target;
    const p = (now - this.changed) / WIDTH_TRANSITION;
    if (p >= 1) return target;
    const eased = p * p * (3 - 2 * p);
    return this.fromWidth + (target - this.fromWidth) * eased;
  }

  private colors(elapsed: number): Rgb[] {
    return this.runs.map((run) => {
      const pulse = this.motion ? PULSE[run.cls] : undefined;
      const lift = pulse
        ? Math.min(0.16, (pulse[1] * (1 - Math.cos(((elapsed % pulse[0]) / pulse[0]) * Math.PI * 2))) * 0.5)
        : 0;
      return blend(DARK[run.cls], WHITE, lift);
    });
  }

  /** Paint one frame into `ctx` at `scale` device pixels per point. */
  draw(ctx: CanvasRenderingContext2D, scale: number, now = performance.now() / 1000, center = false): void {
    const width = this.width(now);
    const elapsed = now - this.clock;
    const colors = this.colors(elapsed);
    const idle = colors.length === 0;
    let stops: Stop[];
    if (idle) {
      stops = [[0, DARK.inactive], [1, DARK.inactive]];
    } else {
      stops = [[0, colors[0]]];
      let edge = 0;
      for (let i = 0; i < this.runs.length - 1; i++) {
        edge += this.runs[i].weight;
        const b = Math.min(MAX_BLEND, Math.min(this.runs[i].weight, this.runs[i + 1].weight) * NEIGHBOR_BLEND);
        stops.push([edge - b, colors[i]], [edge + b, colors[i + 1]]);
      }
      stops.push([1, colors[colors.length - 1]]);
      if (this.motion) stops = withShimmer(stops, elapsed, width - 4);
    }

    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;
    const img = ctx.createImageData(cw, ch);
    const strip = Math.round((width - 4) * scale);
    // The menu bar grows the strip leftwards from the right edge of its slot.
    const right = center ? Math.round((cw + strip) / 2) : cw - Math.round(2 * scale);
    const radius = (THICKNESS * scale) / 2;
    const rx = Math.min(radius, strip / 2);
    const opacity = idle ? IDLE_OPACITY : 1;
    for (let col = 0; col < strip; col++) {
      const x = col + 0.5;
      const fromCap = Math.max(rx - x, x - (strip - rx), 0) * (radius / rx);
      const color = sample(stops, x / strip);
      for (let y = 0; y < ch; y++) {
        const fromCenter = y + 0.5 - ch / 2;
        const edge = radius - Math.hypot(fromCap, fromCenter);
        const coverage = Math.min(1, Math.max(0, edge + 0.5));
        if (coverage === 0) continue;
        const c = blend(color, WHITE, 0.22 * Math.max(0, 1 - Math.max(edge, 0)));
        const px = right - strip + col;
        if (px < 0 || px >= cw) continue;
        const i = (y * cw + px) * 4;
        img.data[i] = c[0];
        img.data[i + 1] = c[1];
        img.data[i + 2] = c[2];
        img.data[i + 3] = Math.round(opacity * coverage * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  }
}

/** Sample jobs: the panel rows and ribbon bands represent the same ordered jobs. */
type DemoJob = [label: string, status: StatusClass];
export const DEMO_SCENES: DemoJob[][] = [
  [["Deploy edge", "attention"], ["Build web", "running"], ["Index docs", "running"], ["Run tests", "running"], ["Watch staging", "monitor"], ["Check types", "success"], ["Lint changes", "success"]],
  [["Build web", "problem"], ["Deploy edge", "attention"], ["Index docs", "running"], ["Run tests", "running"], ["Watch staging", "monitor"], ["Check types", "success"]],
  [["Build web", "problem"], ["Index docs", "running"], ["Run tests", "running"], ["Watch staging", "monitor"], ["Deploy edge", "success"], ["Check types", "success"], ["Lint changes", "success"], ["Generate reports", "success"]],
  [["Index docs", "running"], ["Run tests", "running"], ["Watch staging", "monitor"], ["Build web", "success"], ["Deploy edge", "success"]],
];
const SCENES = DEMO_SCENES.map((jobs) => jobs.map(([, status]) => status));

/** Wire every `canvas[data-ribbon]` on the page. */
export function mountRibbons(): void {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const canvas of document.querySelectorAll<HTMLCanvasElement>("canvas[data-ribbon]")) {
    const scale = Math.max(2, Math.ceil(devicePixelRatio || 1)) * Number(canvas.dataset.zoom ?? 1);
    canvas.width = Math.ceil(ACTIVE_SLOT * scale);
    canvas.height = Math.ceil(18 * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;
    const ribbon = new Ribbon(!reduced);
    const scenes: StatusClass[][] = canvas.dataset.jobs ? [JSON.parse(canvas.dataset.jobs)] : SCENES;
    const panels = canvas.closest("[data-desktop-demo]")
      ?.querySelectorAll<HTMLElement>("[data-demo-scene]");
    let scene = 0;
    ribbon.set(scenes[0]);
    const center = canvas.dataset.align === "center";
    if (reduced) { ribbon.draw(ctx, scale, performance.now() / 1000, center); continue; }
    let next = performance.now() + 2600;
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    const tick = (t: number): void => {
      if (visible) {
        if (canvas.dataset.live !== undefined && scenes.length > 1 && t >= next) {
          scene = (scene + 1) % scenes.length;
          ribbon.set(scenes[scene], t / 1000);
          panels?.forEach((panel, index) => { panel.hidden = index !== scene; });
          next = t + 2600;
        }
        ribbon.draw(ctx, scale, t / 1000, center);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
