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

export interface PixelRect {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}

export interface PixelSprite {
  width: number;
  height: number;
  rects: PixelRect[];
}

/**
 * Compiles a string-array pixel grid into merged horizontal SVG rectangles
 * so every sprite renders with razor-sharp pixel edges and tiny markup.
 */
function compileSprite(
  rows: string[],
  palette: Record<string, string>,
): PixelSprite {
  const height = rows.length;
  const width = rows[0]?.length ?? 0;
  const rects: PixelRect[] = [];

  for (let y = 0; y < height; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const fill = palette[ch];
      if (!fill) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) {
        w++;
      }
      rects.push({ x, y, w, h: 1, fill });
      x += w;
    }
  }

  return { width, height, rects };
}

const SPRITE_PALETTE: Record<string, string> = {
  // Snow
  W: "#f1f5f9",
  w: "#dbe4ee",
  S: "#94a3b8",
  // Spruce needles (dark-mode tuned)
  L: "#2d6a4f",
  G: "#1f4e3a",
  D: "#143527",
  // Wood / bark / sticks
  T: "#523725",
  t: "#3b2618",
  b: "#27180f",
  // Snowman accents
  K: "#1e293b",
  O: "#f97316",
  o: "#ea580c",
  // Fox
  F: "#ea580c",
  f: "#c2410c",
  A: "#f59e0b",
  // Fire / glow
  Y: "#fef3c7",
  y: "#fbbf24",
  E: "#991b1b",
  // Iron / stone
  I: "#475569",
  i: "#334155",
  c: "#1e293b",
  // Ice / frost
  B: "#e0f2fe",
  p: "#bae6fd",
  q: "#7dd3fc",
  // Terrain dirt
  d: "#36251c",
  e: "#291c15",
  u: "#422e23",
  n: "#1b130e",
};

export const TALL_SPRUCE = compileSprite(
  [
    ".......W.......",
    "......WWW......",
    "......wGw......",
    ".....WwLwW.....",
    ".....GLLGG.....",
    "....WWGDDWW....",
    "....wWGGLGw....",
    "...WWGLLGDWW...",
    "...wGLGGDGGw...",
    "..WWGDDGGDDWW..",
    "....WGGLLGW....",
    "...WWGGLGDWW...",
    "..WwGLGGDGGwW..",
    "..SGGDDGGDDGS..",
    ".WWGGLGGGLGGWW.",
    ".wGGLGGDDGGLGw.",
    "..SGGDGGGGDGS..",
    ".WWGGLGGGLGGWW.",
    "WwGLGGDDGGDGGwW",
    "SGGDDGGGGGGDDGS",
    ".DDGGDDGGDDGDD.",
    "......TtT......",
    "......Ttb......",
    "......TtT......",
    "......tTb......",
  ],
  SPRITE_PALETTE,
);

export const SHORT_SPRUCE = compileSprite(
  [
    ".....W.....",
    "....WWW....",
    "....wGw....",
    "...WwLwW...",
    "...GGDGG...",
    "..WWGLGWW..",
    "..wGGLGGw..",
    "...wGDGw...",
    "..WWGLGWW..",
    ".WwGLGGDwW.",
    ".SGGDGGDGS.",
    "WWGGLGLGGWW",
    "wGGDDGGDGGw",
    ".DDGGDGGDD.",
    "....TtT....",
    "....Ttb....",
    "....tTb....",
  ],
  SPRITE_PALETTE,
);

// Classic Minecraft-style snowman — intentionally no hat
export const SNOWMAN = compileSprite(
  [
    "...WWWWW...",
    "..WWWWWWw..",
    "..WKWKWKw..",
    "..WWOOOWw..",
    "..wwwowwS..",
    "....wSw....",
    ".t.WWWWW.t.",
    "..tWWWWwt..",
    "..wWWKWwS..",
    "..wWWWWwS..",
    "..wWWKWwS..",
    "..wwwWwwS..",
    "...SSwSS...",
  ],
  SPRITE_PALETTE,
);

// Curled-up sleeping Minecraft fox resting beside the campfire
export const SLEEPING_FOX = compileSprite(
  [
    ".b...b......",
    ".Fb.bF......",
    "FFAFFFAFA...",
    "FFAFFFAFA...",
    "FKAFKAFAAW..",
    "WwWAAFAFAWW.",
    ".SSwFfFFwSS.",
  ],
  SPRITE_PALETTE,
);

export const CAMPFIRE_LOGS = compileSprite(
  [
    "............",
    "............",
    "............",
    "............",
    "..t.....t...",
    ".tTtEEETtt..",
    "bTTbtEyTbTtb",
    ".bttTttTttb.",
  ],
  SPRITE_PALETTE,
);

export const CAMPFIRE_FLAME = compileSprite(
  [
    ".....y......",
    "....yyy.....",
    "...oyYyo....",
    "...oyYYo....",
    "..ooyYYyo...",
    "..yoyYyoy...",
    "............",
    "............",
  ],
  SPRITE_PALETTE,
);

export const LANTERN_POST = compileSprite(
  [
    ".TT.....",
    ".TTTTT..",
    ".Tt...i.",
    ".Tt..IiI",
    ".Tt..IyI",
    ".Tt..IYI",
    ".Tt..IyI",
    ".Tt..IiI",
    ".Tt...i.",
    ".Tt.....",
    ".Tt.....",
    ".Tb.....",
    ".Tt.....",
    ".tb.....",
  ],
  SPRITE_PALETTE,
);

export const SNOW_MOUND = compileSprite(
  ["...WWWW....", "..WWWWwS...", ".WwSSiiSS..", "SSiiiIiiSS.", "iiiicciiiic"],
  SPRITE_PALETTE,
);

// Seamless 32x6 repeating pixel frost / icicle trim for hero top edge
export const ICICLE_TILE = compileSprite(
  [
    "WWWWwWWWWWWwWWWWWWWWwWWWWWWwWWWW",
    "wSSwBWSSwSSwBBWwSSwBBSSwSSwBWSSw",
    ".p.B..q..p..pB..q..B..p..q..B.p.",
    "....p....q...p.....p..q.....p...",
    ".........p.........q............",
    "................................",
  ],
  SPRITE_PALETTE,
);

// Gentle stepped Minecraft snow drift cap for hero bottom corners
export const SNOW_DRIFT = compileSprite(
  [
    "......WWWWWW........",
    "...WWWWWWWWWWw......",
    ".WWWWwWWWWwWWWWw....",
    "SWwSSWWwSSWWwSSWWw..",
    ".SSS..SSS..SSS..SS..",
  ],
  SPRITE_PALETTE,
);

// Seamless 32x12 repeating Minecraft-inspired snowy grass block terrain
export const TERRAIN_TILE = compileSprite(
  [
    "WWWWWWwWWWWWWWWwWWWWWWWWWWwWWWWW",
    "WWwWWWWWWwWWWWWWWWWWwWWWWWWWWwWW",
    "wSSWWwSSWWWWwSSWWwSWWWwSSWWwSWWw",
    "udSSuudSSSwudSSuuSSuwudSSuuSSudu",
    "deudddeuddddeudddeuddddeuddeudde",
    "edeueddeuedeueeddeuedeeddeuedded",
    "enenedeuedeeneneddeueenenedeuden",
    "neneenenedeneneenendeneneenenede",
    "nnennennennnnennennennennennenne",
    "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
  ],
  SPRITE_PALETTE,
);
