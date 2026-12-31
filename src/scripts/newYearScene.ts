// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  fox,
  rabbit,
  yearSign,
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

function drawSign(ctx: CanvasRenderingContext2D, sign: PixelSprite) {
  const left = (ctx.canvas.width - sign.width) / 2;
  ctx.fillStyle = "#6b3925";
  ctx.fillRect(left - 5, 48, sign.width + 10, 10);
  ctx.fillStyle = "#351f24";
  ctx.fillRect(left - 4, 47, sign.width + 8, 10);
  ctx.fillStyle = "#bb7435";
  ctx.fillRect(left - 4, 46, sign.width + 8, 1);
  ctx.fillRect(left - 4, 57, sign.width + 8, 1);
  ctx.fillRect(left - 3, 51, 1, 1);
  ctx.fillRect(left + sign.width + 2, 51, 1, 1);
  ctx.fillStyle = snow;
  ctx.fillRect(left - 4, 46, 9, 1);
  ctx.fillRect(left - 2, 45, 5, 1);
  ctx.fillRect(left + sign.width, 46, 4, 1);
  drawSprite(ctx, sign, left, 48);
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
) {
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i < 5 ? "#c39a6f" : gold;
    ctx.fillRect(x + side * i, y + 8 - i, 1, 1);
  }
  x += side * 8;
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

function firework(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  age: number,
  heart: boolean,
) {
  if (age < 0 || age > 1200) return;
  if (age < 300) {
    const height = Math.round((1 - age / 300) ** 2 * (48 - y));
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i === 0 ? light : color;
      ctx.fillRect(x, y + height + i * 2, 1, 1);
    }
    return;
  }

  const progress = (age - 300) / 900;
  const spread = radius * (1 - (1 - progress) ** 3);
  const fall = progress ** 2 * 8;
  ctx.globalAlpha = Math.min(1, (1 - progress) * 2.5);
  const count = heart ? 36 : 16;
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
    const reach = heart || i % 2 === 0 ? spread : spread * 0.72;
    ctx.fillStyle = i % 4 === 0 ? light : color;
    ctx.fillRect(
      Math.round(x + dx * reach),
      Math.round(y + dy * reach + fall),
      1,
      1,
    );
    if (!heart) {
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(x + dx * reach * 0.72),
        Math.round(y + dy * reach * 0.72 + fall),
        1,
        1,
      );
    }
  }
  if (!heart && progress < 0.55) glint(ctx, x, y, light);
  ctx.globalAlpha = 1;
}

const duration = 3600;

export function startShow(button: HTMLButtonElement, year: number) {
  const ctx = button.querySelector("canvas")!.getContext("2d");
  if (!ctx) return;

  const sign = yearSign(year);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let alternate = false;
  let frame = 0;

  const draw = (time: number) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    const left = alternate ? ice : gold;
    const right = alternate ? gold : ice;
    firework(ctx, 19, 16, 14, left, time - 250, false);
    firework(ctx, 136, 14, 13, right, time - 600, false);
    firework(ctx, 42, 10, 8, pink, time - 1200, true);
    firework(ctx, 113, 12, 9, pink, time - 1500, true);
    firework(ctx, 16, 14, 12, right, time - 2050, false);
    firework(ctx, 140, 16, 13, left, time - 2300, false);

    // Let the last pair settle into a postcard until the next tap.
    const finale = Math.min(620, time - 2820);
    firework(ctx, 32, 12, 11, alternate ? pink : gold, finale, alternate);
    firework(ctx, 123, 13, 11, alternate ? ice : pink, finale, !alternate);
    glint(ctx, 9, 33, gold);
    glint(ctx, 144, 30, ice);
    glint(ctx, 45, 22, ice);
    glint(ctx, 110, 23, gold);

    drawSnow(ctx);
    const hop = (delay: number) => {
      const t = (time - delay) / 400;
      return t > 0 && t < 1 ? Math.round(16 * t * (1 - t)) : 0;
    };
    const foxY = hop(400) + hop(1430) + hop(3020);
    const rabbitY = hop(750) + hop(1700) + hop(3020);
    sparkler(ctx, 38, 40 - foxY, 1, time);
    sparkler(ctx, 117, 39 - rabbitY, -1, time);
    drawSprite(ctx, fox, 14, 26 - foxY);
    drawSprite(ctx, rabbit, 115, 25 - rabbitY);
    drawSign(ctx, sign);
  };

  function play() {
    cancelAnimationFrame(frame);
    if (reduced.matches || document.hidden) {
      draw(duration);
      return;
    }
    const start = performance.now();
    function tick(now: number) {
      const elapsed = Math.min(duration, now - start);
      draw(elapsed);
      if (elapsed < duration) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }

  function replay() {
    alternate = !alternate;
    play();
  }

  button.setAttribute("aria-label", `Light the fireworks for ${year}`);
  button.title = "Light the fireworks";
  button.addEventListener("click", replay);
  reduced.addEventListener("change", play);
  play();

  const untilMidnight = new Date(year, 0, 1).getTime() - Date.now();
  const encore =
    untilMidnight > 0 ? window.setTimeout(replay, untilMidnight) : undefined;

  return () => {
    window.clearTimeout(encore);
    cancelAnimationFrame(frame);
    reduced.removeEventListener("change", play);
    button.removeEventListener("click", replay);
  };
}
