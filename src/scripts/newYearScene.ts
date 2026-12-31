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

import {
  fox,
  foxSmile,
  rabbit,
  rabbitSmile,
  sled,
} from "../components/decorations/newYearSprites";
import type { PixelSprite } from "../components/decorations/pixelSprites";

const gold = "#ffbe38";
const light = "#fff1ab";
const pink = "#ff8594";
const ice = "#81e8df";
const snow = "#eff8ff";

function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: PixelSprite,
  x: number,
  y: number,
) {
  for (const rect of sprite.rects) {
    ctx.fillStyle = rect.fill;
    ctx.fillRect(x + rect.x, y + rect.y, rect.w, rect.h);
  }
}

function drawAnimal(
  ctx: CanvasRenderingContext2D,
  isFox: boolean,
  x: number,
  y: number,
  smiling: boolean,
) {
  drawSprite(ctx, isFox ? fox : rabbit, x, y);
  if (smiling) {
    if (isFox) drawSprite(ctx, foxSmile, x + 10, y + 14);
    else drawSprite(ctx, rabbitSmile, x + 4, y + 13);
  }
}

function drawSnow(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#627a9a";
  ctx.fillRect(15, 55, 126, 2);
  ctx.fillRect(40, 57, 78, 1);
  ctx.fillStyle = "#b9d1e4";
  ctx.fillRect(11, 54, 134, 2);
  ctx.fillRect(30, 56, 13, 1);
  ctx.fillRect(106, 56, 7, 1);
  ctx.fillStyle = snow;
  ctx.fillRect(16, 53, 124, 2);
  for (const x of [6, 12, 45, 50, 100, 138, 147]) {
    ctx.fillRect(x, 54, 3, 1);
    ctx.fillRect(x + 2, 53, 4, 1);
  }
}

function glint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(x - 1, y, 3, 1);
  ctx.fillRect(x, y - 2, 1, 5);
  ctx.fillStyle = "#fff";
  ctx.fillRect(x, y, 1, 1);
}

function sparkler(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  side: number,
  time: number,
  lift: number,
) {
  const height = 8 + lift;
  const reach = 8 - lift;
  for (let i = 0; i < height; i++) {
    ctx.fillStyle = i < height - 3 ? "#c39a6f" : gold;
    ctx.fillRect(x + side * Math.round((reach * i) / height), y - i, 1, 1);
  }
  x += side * reach;
  y -= height;
  glint(ctx, x, y, light);
  ctx.fillStyle = gold;
  const phase = Math.floor(time / 120) % 2;
  for (const dx of [-1, 1]) {
    for (const dy of [-1, 1]) {
      ctx.fillRect(x + dx * (2 + phase), y + dy * (3 - phase), 1, 1);
    }
    ctx.fillRect(x + dx * (4 - phase), y, 1, 1);
  }
}

function burst(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  age: number,
  heart = false,
) {
  if (age < 0 || age >= 1000) return;
  const t = age / 1000;
  const spread = radius * (1 - (1 - t) ** 3);
  const fall = t * t * 9;
  ctx.globalAlpha = Math.min(1, (1 - t) * 2.5);
  const count = heart ? radius * 4 : 20;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const dx = heart ? Math.sin(angle) ** 3 : Math.cos(angle);
    const dy = heart
      ? (-13 * Math.cos(angle) +
          5 * Math.cos(2 * angle) +
          2 * Math.cos(3 * angle) +
          Math.cos(4 * angle)) /
        17
      : Math.sin(angle);
    const reach = heart || i % 2 === 0 ? spread : spread * 0.68;
    const tipX = Math.round(x + dx * reach);
    const tipY = Math.round(y + dy * reach + fall);
    ctx.fillStyle = color;
    if (!heart) {
      // The trailing sparks lag behind and fall away from the bright tips.
      for (let j = 1; j <= 3; j++) {
        const r = reach * (1 - j * 0.13);
        ctx.fillRect(
          Math.round(x + dx * r),
          Math.round(y + dy * r + fall * (1 + j / 5)),
          1,
          1,
        );
      }
    }
    ctx.fillStyle = i % 4 === 0 ? light : color;
    ctx.fillRect(tipX, tipY, 1, 1);
    if (!heart && i % 4 === 0 && t > 0.28 && t < 0.7) {
      glint(ctx, tipX, tipY, color);
    }
  }
  if (t < 0.15 || (!heart && t < 0.55)) glint(ctx, x, y, light);
  ctx.globalAlpha = 1;
}

type Point = [number, number];

function firework(
  ctx: CanvasRenderingContext2D,
  age: number,
  [fromX, fromY]: Point,
  [x, y]: Point,
  radius: number,
  color: string,
  heart = false,
) {
  if (age < 0 || age > flight + 1000) return;
  // Sample a single arc at several earlier instants for the comet trail.
  for (let i = 12; i >= 0; i--) {
    const t = (age - i * 18) / flight;
    if (t < 0 || t >= 1) continue;
    const px = Math.round(fromX + (x - fromX) * t * t + 6 * t * (1 - t));
    const py = Math.round(y + (fromY - y) * (1 - t) ** 2 - 13 * t * (1 - t));
    ctx.globalAlpha = 1 - i / 14;
    if (i === 0) {
      ctx.fillStyle = color;
      ctx.fillRect(px - 1, py - 1, 3, 3);
      glint(ctx, px, py, light);
    } else {
      ctx.fillStyle = i % 3 ? color : light;
      ctx.fillRect(px, py + Math.round((i * i) / 45), 1, 1);
    }
  }
  ctx.globalAlpha = 1;
  burst(ctx, x, y, radius, color, age - flight, heart);
}

const flight = 520;
const finale = 3020;
const duration = finale + flight + 1000;

function drawFriend(
  ctx: CanvasRenderingContext2D,
  isFox: boolean,
  time: number,
  alternate: boolean,
) {
  const first = time - (isFox ? 280 : 710);
  const second = time - (isFox ? 1510 : 1840);
  const last = time - finale;
  const color = isFox !== alternate ? gold : ice;
  const handY = isFox ? 48 : 47;
  const tip: Point = [43, handY - 4 - 11];

  // Mirror the throws so both animals launch from the tips of their sparklers.
  ctx.save();
  if (!isFox) {
    ctx.translate(ctx.canvas.width, 0);
    ctx.scale(-1, 1);
  }
  firework(ctx, first, tip, [17, 15], 16, color);
  firework(ctx, second, tip, [39, 10], 11, pink, true);
  firework(ctx, last, tip, [13, 16], 13, color);
  // Keep the inner pair in bloom as the outer sparks drift away.
  const heart = isFox === alternate;
  const hold = Math.min(last, flight + 400);
  firework(ctx, hold, tip, [33, 11], 12, heart ? pink : gold, heart);
  ctx.restore();

  const distance = Math.min(Math.abs(first), Math.abs(second), Math.abs(last));
  const hop = Math.round(4 * Math.max(0, 1 - (distance / 240) ** 2));
  const lift = Math.round(3 * Math.max(0, 1 - distance / 210));
  sparkler(ctx, isFox ? 38 : 117, handY - hop, isFox ? 1 : -1, time, lift);
  drawAnimal(ctx, isFox, isFox ? 14 : 115, (isFox ? 26 : 25) - hop, hop >= 3);
}

function drawHero(
  ctx: CanvasRenderingContext2D,
  time: number,
  alternate: boolean,
) {
  glint(ctx, 9, 33, gold);
  glint(ctx, 144, 30, ice);
  glint(ctx, 46, 22, ice);
  glint(ctx, 109, 23, gold);
  drawSnow(ctx);
  drawFriend(ctx, true, time, alternate);
  drawFriend(ctx, false, time, alternate);
}

function drawSled(ctx: CanvasRenderingContext2D, time: number, isFox: boolean) {
  const slide = Math.min(1, time / 950);
  const x = 14 - Math.round(50 * (1 - slide) ** 2);
  const hop = Math.round(3 * Math.sin(slide * Math.PI) ** 2);

  ctx.fillStyle = "#b9d1e4";
  ctx.fillRect(3, 38, 51, 1);
  ctx.fillStyle = snow;
  ctx.fillRect(11, 37, 39, 1);
  for (let i = 0; i < 8; i++) {
    const t = (time / 460 + i / 8) % 1;
    const rise = Math.round(t * (1 - t) * (i % 2 ? 22 : 42));
    if (time < 950 + t * 460) {
      ctx.fillRect(x - Math.round(t * 14), 36 - hop - rise, 2, 1);
    }
  }

  drawSprite(ctx, sled, x, 30 - hop);
  drawAnimal(ctx, isFox, x + (isFox ? 1 : 4), (isFox ? 5 : 4) - hop, slide < 1);
  glint(ctx, 7, 23, ice);
  burst(
    ctx,
    49,
    11,
    10,
    isFox ? gold : pink,
    Math.min(410, time - 840),
    !isFox,
  );
}

function drawCamp(ctx: CanvasRenderingContext2D, time: number) {
  const launch = time - 300;
  const heart = time - 1630;
  const distance = Math.min(Math.abs(launch), Math.abs(heart));
  const hop = Math.round(4 * Math.max(0, 1 - (distance / 250) ** 2));
  for (const mirror of [false, true]) {
    ctx.save();
    if (mirror) {
      ctx.translate(ctx.canvas.width, 0);
      ctx.scale(-1, 1);
    }
    const color = mirror ? ice : gold;
    firework(ctx, launch, [56, 56], [20, 23], 19, color);
    glint(ctx, 13, 51, color);
    ctx.restore();
  }
  firework(
    ctx,
    Math.min(heart, flight + 450),
    [56, 56],
    [56, 20],
    23,
    pink,
    true,
  );
  sparkler(ctx, 49, 68 - hop, 1, time, 0);
  sparkler(ctx, 63, 68 - hop, -1, time, 0);
  drawAnimal(ctx, true, 25, 48 - hop, hop >= 3);
  drawAnimal(ctx, false, 61, 47 - hop, hop >= 3);
}

function animation(
  ctx: CanvasRenderingContext2D,
  duration: number,
  draw: (time: number) => void,
) {
  let frame = 0;
  function stop() {
    cancelAnimationFrame(frame);
  }
  function play(still: boolean) {
    stop();
    const start = performance.now();
    function tick(now: number) {
      const elapsed = still ? duration : Math.min(duration, now - start);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      draw(elapsed);
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  return { play, stop };
}

export function startShow(button: HTMLButtonElement, year: number) {
  const ctx = button.querySelector("canvas")!.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let alternate = false;
  const hero = animation(ctx, duration, (time) =>
    drawHero(ctx, time, alternate),
  );
  const scenes = new Map<Element, ReturnType<typeof animation>>();
  const threshold = 0.4;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const scene = scenes.get(entry.target)!;
        if (entry.intersectionRatio >= threshold) scene.play(reduced.matches);
        else scene.stop();
      }
    },
    { threshold },
  );

  for (const canvas of document.querySelectorAll<HTMLCanvasElement>(
    "canvas[data-new-year-scene]",
  )) {
    const context = canvas.getContext("2d");
    if (!context) continue;
    const name = canvas.dataset.newYearScene;
    const scene =
      name === "camp"
        ? animation(context, 2600, (time) => drawCamp(context, time))
        : animation(context, 1410, (time) =>
            drawSled(context, time, name === "fox"),
          );
    scenes.set(canvas, scene);
    observer.observe(canvas);
  }

  function play() {
    hero.play(reduced.matches || document.hidden);
    if (reduced.matches) {
      for (const scene of scenes.values()) scene.play(true);
    }
  }

  function replay() {
    alternate = !alternate;
    play();
  }

  button.addEventListener("click", replay);
  reduced.addEventListener("change", play);
  play();

  const untilMidnight = new Date(year, 0, 1).getTime() - Date.now();
  const encore =
    untilMidnight > 0 ? window.setTimeout(replay, untilMidnight) : undefined;

  return () => {
    window.clearTimeout(encore);
    observer.disconnect();
    for (const scene of scenes.values()) scene.stop();
    hero.stop();
    reduced.removeEventListener("change", play);
    button.removeEventListener("click", replay);
  };
}
