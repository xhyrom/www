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
  ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
  ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
  ["11111", "00001", "00001", "00010", "00100", "00100", "00100"],
  ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
];

export function yearDigits(year: number) {
  return [...String(year)].map((digit) => {
    const rows = digits[Number(digit)].map((row, i) =>
      row.replaceAll("1", i < 2 ? "y" : "Y"),
    );
    return compileSprite(rows, palette);
  });
}
