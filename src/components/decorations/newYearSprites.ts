// SPDX-License-Identifier: AGPL-3.0-or-later

import { compileSprite } from "./pixelSprites";

const palette = {
  k: "#281c27",
  b: "#723437",
  r: "#bd4927",
  o: "#f57930",
  a: "#ffa34c",
  w: "#fff8e6",
  s: "#d0e4f0",
  d: "#7995af",
  p: "#ff9395",
  R: "#e44d57",
  T: "#167889",
  t: "#4ed8ce",
  Y: "#ffbe38",
  y: "#ffed99",
};

export const fox = compileSprite(
  [
    "...............yy.........",
    "...............yY.........",
    "...............tt.........",
    "..............ttTT........",
    "..............wwss........",
    ".............ttttTT.......",
    "........bb...wwwwss...bb..",
    "........bob.ttttttTT.bob..",
    "........boobYYYYYYYYboob..",
    "........bopooaaaaaaaopob..",
    "........roprooooooaorpor..",
    "........roooaaaooooaaaor..",
    ".......roooooooooooooooor.",
    ".......roooowwooooowwooor.",
    "......rooookkoooooookkoooa",
    "......rwwwokkoowwwookkowww",
    "ww....swwppwwwwkkkwwwwppww",
    "wwws...swwwwwwwwbwwwwwwws.",
    "swwww...sswwwwwwwwwwwwss..",
    ".swwaa....TttttttttttT....",
    ".raaaao..ttTtTttttTTTtT...",
    ".rooooorrTTToowwwwwwooorww",
    "..roooorrtTooawwwwwwroaaws",
    "..broooroTTooowwwwwwrooos.",
    "...brroorroorowwwwwwroo...",
    "....bbrrrooobowwwwwwoob...",
    "......bbbrroorrrrrroorb...",
    "..........bkkb....bkkb....",
  ],
  palette,
);

export const rabbit = compileSprite(
  [
    ".....sss.............",
    "....swwws.......ss...",
    "....swwws......swws..",
    "....swppws....swwws..",
    "....swppws...swppws..",
    "....swppws...swppws..",
    "....swppws..swppws...",
    "....swppws..swppws...",
    "....swwwswwwswwws....",
    "....swwwwwwwwwwws....",
    "...swwwwwwwwwwwwws...",
    "..swwwwwwwwwwwwwwws..",
    ".swwwwwwwwwwwwwwwws..",
    ".swwwkkwwwwwwwkkwwws.",
    ".swwwkkwwwwwwwkkwwws.",
    ".swwppwwwbbbwwwppwws.",
    ".swwwwwwwwbwwwwwwwss.",
    "..sswwwwwwwwwwwwsssd.",
    "....dsssssssssssssd..",
    ".....bRRRRRRRRRRRb...",
    "...ssRRYRRRYRRRYRRb..",
    ".swwwssbbbbbbbbRRbs..",
    ".swwwswwwwwwwwsYYsws.",
    "..ssswwwwwwwwwsRRsws.",
    "....swwwwwwwwwsbbssds",
    "....sswwwwwwwwwwsssss",
    ".....dsswwwwwwwssdds.",
    "....swwwssssswwws....",
    "....dsssd...dsssd....",
  ],
  palette,
);

const digits = [
  ["01110", "11001", "11001", "11001", "11001", "11001", "01110"],
  ["00110", "01110", "00110", "00110", "00110", "00110", "01111"],
  ["01110", "11011", "00011", "00110", "01100", "11000", "11111"],
  ["11110", "00011", "00011", "01110", "00011", "00011", "11110"],
  ["00011", "00111", "01111", "11011", "11111", "00011", "00011"],
  ["11111", "11000", "11000", "11110", "00011", "00011", "11110"],
  ["01111", "11000", "11000", "11110", "11011", "11011", "01110"],
  ["11111", "00011", "00011", "00110", "00110", "01100", "01100"],
  ["01110", "11011", "11011", "01110", "11011", "11011", "01110"],
  ["01110", "11011", "11011", "01111", "00011", "00011", "11110"],
];

export function yearSign(year: number) {
  const numbers = [...String(year)].map((digit) => digits[Number(digit)]);
  const rows = numbers[0].map((_, i) =>
    numbers
      .map((number) => number[i])
      .join("..")
      .replaceAll("1", i < 2 ? "y" : "Y"),
  );
  return compileSprite(rows, palette);
}
