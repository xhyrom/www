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

export const foxSmile = compileSprite(
  [".kk.......kk.", "kook.....kook"],
  palette,
);
export const rabbitSmile = compileSprite(
  [".kk.......kk.", "kwwk.....kwwk"],
  palette,
);

export const sled = compileSprite(
  [
    "..............................yy..",
    ".............................yYYy.",
    ".aaaaaaaaaaaaaaaaaaaaaaaaaaa..RRy.",
    ".RRRRRRRRRRRRRRRRRRRRRRRRRRR..RR..",
    ".....bb...............bb.....RR...",
    ".....bb...............bb....RR....",
    "ddddddddddddddddddddddddddddd.....",
    ".ssssssssssssssssssssssssss.......",
  ],
  palette,
);
