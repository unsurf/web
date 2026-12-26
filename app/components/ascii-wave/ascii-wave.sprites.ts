import type { WaveSprite } from "./ascii-wave.types";

/** Drawn by hand and laid over the wave: at this size the picture's own surfer dissolves into noise. */
export const WAVE_SPRITES: readonly WaveSprite[] = [
  {
    material: "figure",
    col: 27,
    row: 29,
    lines: [
      "   ,@@.   ",
      "   @@@@   ",
      "   '@@'   ",
      "  /@@@@\\  ",
      " @@@@@@@\\ ",
      " @|@@@@|@=",
      " @|@@@@   ",
      " @ @@@@   ",
      " ' %%%%   ",
      "   %%%%   ",
      "   @||@   ",
      "   @  @   ",
      "   @  @   ",
      "  .@  @.  ",
    ],
  },
  {
    material: "board",
    col: 37,
    row: 28,
    lines: [
      "  /\\  ",
      " /##\\ ",
      " #### ",
      "/####\\",
      "######",
      "######",
      "######",
      "######",
      "######",
      "######",
      "######",
      "\\####/",
      " #### ",
      " \\##/ ",
      "  ##  ",
    ],
  },
];
