import type { CharState } from "./states";

/**
 * Character artwork, one pose per state (public/sprites/*.png).
 *
 * Every image was trimmed and scaled with one shared scale (standing = 200 CSS
 * px tall) and saved at 2× for sharp rendering on scaled screens. `w`/`h` are
 * the display size in CSS px; the pose stands on the bottom-center of the box.
 * Poses face RIGHT; the app mirrors them when she walks left.
 *
 * Motion comes from CSS (App.css, ".state-<name> .sprite"). To add real
 * frame-by-frame animation later, list several images in `frames` with an
 * `fps`. For lip-sync, give `talk` two frames [mouth closed, mouth open] and
 * `lipSync: true`.
 */
export interface Pose {
  frames: string[];
  fps?: number;
  w: number;
  h: number;
  lipSync?: boolean;
  /** How far above the image bottom she sits (CSS px), for the perch pose. */
  seat?: number;
  /** Middle of her eyes (CSS px from the image's top-left), for the sunglasses. */
  face?: { x: number; y: number; tilt?: number };
}

const pose = (name: string, w: number, h: number, extra: Partial<Pose> = {}): Pose => ({
  frames: [`/sprites/${name}.png`],
  w,
  h,
  ...extra,
});

const IDLE = pose("idle", 63, 200, { face: { x: 31, y: 22 } });
/** Floating in the air: used while she's held by the cursor and while falling. */
const FLOAT = pose("fall", 151, 121, { face: { x: 128, y: 21, tilt: 8 } });

/** Several poses for one state = one is picked at random each time. */
export const sprites: Record<CharState, Pose[]> = {
  idle: [IDLE],
  talk: [IDLE],
  walk: [pose("walk", 45, 200)],
  sit: [pose("sit", 58, 112, { face: { x: 28, y: 22 } })],
  perch: [pose("perch", 120, 164, { seat: 64, face: { x: 64, y: 21, tilt: 6 } })],
  laydown: [pose("laydown-a", 210, 65), pose("laydown-b", 193, 88)],
  sleep: [pose("sleep", 207, 64)],
  dance: [pose("dance", 63, 210, { face: { x: 31, y: 32 } })],
  music: [pose("music", 58, 122, { face: { x: 28, y: 32 } })],
  grabbed: [FLOAT],
  fall: [FLOAT],
  jump: [FLOAT],
  // Door scenes. Enter ends in her normal pose; the drawn doorway (ENTER_ART)
  // shows over it first. Exit is her back, walking into the doorway.
  enter: [IDLE],
  exit: [pose("exit", 76, 200)],
};

/**
 * She stands in the open doorway, hand on the knob (enter.png, 98×238). Laid
 * over the idle pose, bottoms aligned: `left` centres her body (61.5 px into
 * the art) on the idle pose (31.5 px). The door frame stands on the floor and
 * she is 20 px up in the doorway, so she steps down as she comes out.
 */
export const ENTER_ART = { src: "/sprites/enter.png", w: 98, h: 238, left: 31.5 - 61.5 };

/** Seat height of the perch pose, used to sink her window below the edge. */
export const PERCH_SEAT = sprites.perch[0].seat ?? 0;
/** How tall she is above her seat when perched (CSS px): the room she needs. */
export const PERCH_HEADROOM = sprites.perch[0].h - PERCH_SEAT;
