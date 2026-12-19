// Photo and video bubbles are all one width, so a run of them lines up down the
// thread instead of each bubble taking the width of whatever caption happens to
// sit under it. The height follows the photo's own shape, clamped: unclamped, a
// phone screenshot (about 0.45 wide-to-tall) would be a column half the screen
// high, and a panorama would be a letterbox slit. Beyond the clamp the photo is
// center-cropped to fit, which is what every messenger does, and tapping still
// opens the untouched original full screen.
export const MEDIA_BUBBLE_WIDTH = 220;
const MEDIA_MIN_ASPECT = 0.75; // portrait floor: 220 x 293
const MEDIA_MAX_ASPECT = 1.9; // landscape ceiling: 220 x 116
// Until the real dimensions are read, 4:3 keeps the row from jumping far.
export const MEDIA_DEFAULT_ASPECT = 4 / 3;

export function mediaHeightForAspect(aspect: number | null): number {
  const ratio = Math.min(
    MEDIA_MAX_ASPECT,
    Math.max(MEDIA_MIN_ASPECT, aspect ?? MEDIA_DEFAULT_ASPECT),
  );
  return Math.round(MEDIA_BUBBLE_WIDTH / ratio);
}
