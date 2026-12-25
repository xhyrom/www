/**
 * @license
 * Copyright (c) 2022 Jozef Steinhübl
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

interface Flake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  tint: string;
  shape: "square" | "plus" | "diamond";
}

const FLAKES_PALETTE = ["#ffffff", "#e2e8f0", "#cbd5e1", "#e0f2fe"];

export function isWinterSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  return month < 3 || month === 11;
}

function createFlake(width: number, height: number, scatterY: boolean): Flake {
  const depth = Math.random();
  let size: number;
  let speedY: number;
  let opacity: number;
  let shape: Flake["shape"] = "square";

  if (depth < 0.55) {
    // Distant fine pixel snow
    size = 2;
    speedY = 14 + Math.random() * 14;
    opacity = 0.25 + Math.random() * 0.25;
  } else if (depth < 0.88) {
    // Mid layer crisp square flakes
    size = 3;
    speedY = 24 + Math.random() * 18;
    opacity = 0.45 + Math.random() * 0.28;
    if (Math.random() < 0.2) shape = "diamond";
  } else {
    // Foreground gentle pixel snowflakes
    size = Math.random() < 0.5 ? 2 : 1; // grid unit for plus/diamond shapes
    speedY = 32 + Math.random() * 20;
    opacity = 0.6 + Math.random() * 0.25;
    shape = Math.random() < 0.65 ? "plus" : "square";
    if (shape === "square") size = 4;
  }

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -12 - Math.random() * 40,
    size,
    speedY,
    driftX: (Math.random() - 0.35) * 6,
    swayAmp: 6 + Math.random() * 14,
    swayFreq: 0.4 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
    opacity,
    tint: FLAKES_PALETTE[Math.floor(Math.random() * FLAKES_PALETTE.length)],
    shape,
  };
}

function drawFlake(ctx: CanvasRenderingContext2D, flake: Flake, time: number) {
  const x = Math.round(
    flake.x + Math.sin(time * flake.swayFreq + flake.phase) * flake.swayAmp,
  );
  const y = Math.round(flake.y);
  const s = flake.size;

  ctx.globalAlpha = flake.opacity;
  ctx.fillStyle = flake.tint;

  if (flake.shape === "square") {
    ctx.fillRect(x, y, s, s);
  } else if (flake.shape === "plus") {
    const unit = Math.max(2, s);
    ctx.fillRect(x, y - unit, unit, unit * 3);
    ctx.fillRect(x - unit, y, unit * 3, unit);
  } else {
    const unit = 2;
    ctx.fillRect(x, y - unit, unit, unit);
    ctx.fillRect(x - unit, y, unit * 3, unit);
    ctx.fillRect(x, y + unit, unit, unit);
  }
}

export function initSnow(canvas: HTMLCanvasElement): () => void {
  if (!isWinterSeason()) {
    return () => {};
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let flakes: Flake[] = [];
  let rafId = 0;
  let lastTime = performance.now();
  let elapsed = 0;
  let isPaused = document.hidden;

  function targetFlakeCount(w: number, h: number): number {
    if (w < 640) return 38;
    const areaScaled = Math.round((w * h) / 17000);
    return Math.max(55, Math.min(105, areaScaled));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx!.imageSmoothingEnabled = false;

    const desired = targetFlakeCount(width, height);
    if (flakes.length === 0) {
      flakes = Array.from({ length: desired }, () =>
        createFlake(width, height, true),
      );
    } else if (flakes.length < desired) {
      while (flakes.length < desired) {
        flakes.push(createFlake(width, height, true));
      }
    } else if (flakes.length > desired) {
      flakes.length = desired;
    }

    if (reducedMotion) {
      render();
    }
  }

  function render() {
    ctx!.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      drawFlake(ctx!, flakes[i], elapsed);
    }
    ctx!.globalAlpha = 1;
  }

  function tick(now: number) {
    if (isPaused) {
      rafId = 0;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += dt;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.y += f.speedY * dt;
      f.x += f.driftX * dt;

      if (f.y > height + 16) {
        flakes[i] = createFlake(width, height, false);
      } else if (f.x < -24) {
        f.x = width + 20;
      } else if (f.x > width + 24) {
        f.x = -20;
      }
    }

    render();
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (reducedMotion || isPaused || rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function handleVisibility() {
    isPaused = document.hidden;
    if (isPaused) stop();
    else start();
  }

  function handleBlur() {
    isPaused = true;
    stop();
  }

  function handleFocus() {
    if (!document.hidden) {
      isPaused = false;
      start();
    }
  }

  resize();
  if (reducedMotion) {
    render();
  } else {
    start();
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", handleVisibility);
  window.addEventListener("blur", handleBlur);
  window.addEventListener("focus", handleFocus);

  return () => {
    stop();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", handleVisibility);
    window.removeEventListener("blur", handleBlur);
    window.removeEventListener("focus", handleFocus);
  };
}
