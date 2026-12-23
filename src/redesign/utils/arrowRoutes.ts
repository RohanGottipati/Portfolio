import type { RouteContext, RouteResult } from '../components/SketchArrows';

/**
 * "Currently" → tagline.
 * Drops below the bio, swings left under it, climbs the empty gutter between the
 * header column and the bio, then hooks left into the end of the tagline — so it
 * never crosses the bio text or the social links.
 */
export function currentlyToTagline(ctx: RouteContext): RouteResult | null {
  const currently = ctx.lastLine('currently');
  const tagline = ctx.lastLine('tagline');
  const social = ctx.box('social');
  const bio = ctx.box('bio');
  if (!currently || !tagline || !social || !bio) return null;

  // Leave from the left part of the word; the education arrow leaves from its centre.
  const sx = currently.left + currently.width * 0.25;
  const sy = currently.bottom + 4;
  const ex = tagline.right + 8;
  const ty = tagline.top + tagline.height / 2;

  // Centre of the empty column between the header content and the bio text.
  const leftEdge = Math.max(tagline.right, social.right);
  const gx = (leftEdge + bio.left) / 2;
  // Lowest point of the swoop: clear of both the bio and the social links.
  const lowY = Math.max(bio.bottom, social.bottom) + 22;
  // Where the line turns from the swoop into the climb up the gutter.
  const ay = (ty + lowY) / 2;

  const line = [
    `M ${sx} ${sy}`,
    `C ${sx} ${lowY + 10}, ${gx} ${lowY + 10}, ${gx} ${ay}`,
    `C ${gx} ${ty + (ay - ty) * 0.4}, ${ex + (gx - ex) * 0.5} ${ty}, ${ex} ${ty}`
  ].join(' ');

  return { line, end: { x: ex, y: ty }, back: { x: 1, y: 0 } };
}
