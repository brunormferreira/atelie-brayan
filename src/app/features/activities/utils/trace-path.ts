export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface TraceTrail {
  readonly points: readonly Point[];
  readonly lengths: readonly number[];
  readonly total: number;
}

const MAX_COORDINATE = 100;
const EPSILON = 0.0001;

function clampCoordinate(value: number): number {
  return Math.min(MAX_COORDINATE, Math.max(0, value));
}

export function distanceBetween(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Smooths the waypoints with a Catmull-Rom spline so a finger can follow a
 * soft curve while collision checks stay a simple list of points.
 */
export function smoothPathPoints(
  waypoints: readonly Point[],
  samplesPerSegment = 6,
): readonly Point[] {
  if (waypoints.length <= 2) {
    return [...waypoints];
  }

  const samples = Math.max(2, Math.floor(samplesPerSegment));
  const result: Point[] = [];

  for (let index = 0; index < waypoints.length - 1; index += 1) {
    const p0 = waypoints[Math.max(0, index - 1)] ?? waypoints[0]!;
    const p1 = waypoints[index]!;
    const p2 = waypoints[index + 1]!;
    const p3 = waypoints[Math.min(waypoints.length - 1, index + 2)] ?? p2;

    for (let step = 0; step < samples; step += 1) {
      const t = step / samples;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      result.push({ x: clampCoordinate(x), y: clampCoordinate(y) });
    }
  }

  const last = waypoints[waypoints.length - 1]!;
  result.push({ x: last.x, y: last.y });
  return result;
}

export function cumulativeLengths(points: readonly Point[]): readonly number[] {
  const lengths: number[] = [0];
  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1]!;
    const current = points[index]!;
    lengths.push((lengths[index - 1] ?? 0) + distanceBetween(previous, current));
  }
  return lengths;
}

export function buildTrail(points: readonly Point[]): TraceTrail {
  const lengths = cumulativeLengths(points);
  return { points, lengths, total: lengths[lengths.length - 1] ?? 0 };
}

/**
 * Returns the point at a given distance along the sampled path, interpolating
 * between the two samples that surround it.
 */
export function pointAtLength(
  points: readonly Point[],
  lengths: readonly number[],
  length: number,
): Point {
  const first = points[0] ?? { x: 0, y: 0 };
  const total = lengths[lengths.length - 1] ?? 0;
  if (length <= 0 || points.length < 2) {
    return first;
  }
  if (length >= total) {
    return points[points.length - 1] ?? first;
  }

  for (let index = 1; index < points.length; index += 1) {
    const segmentEnd = lengths[index] ?? 0;
    if (segmentEnd < length) {
      continue;
    }

    const segmentStart = lengths[index - 1] ?? 0;
    const span = segmentEnd - segmentStart;
    const ratio = span > EPSILON ? (length - segmentStart) / span : 0;
    const from = points[index - 1] ?? first;
    const to = points[index] ?? first;
    return {
      x: from.x + (to.x - from.x) * ratio,
      y: from.y + (to.y - from.y) * ratio,
    };
  }

  return points[points.length - 1] ?? first;
}

/** Points from the start of the path up to the given distance, tip included. */
export function slicePath(
  points: readonly Point[],
  lengths: readonly number[],
  length: number,
): readonly Point[] {
  const first = points[0];
  if (!first || length <= 0) {
    return first ? [first] : [];
  }

  const total = lengths[lengths.length - 1] ?? 0;
  if (length >= total) {
    return [...points];
  }

  const sliced: Point[] = [first];
  for (let index = 1; index < points.length; index += 1) {
    const pointLength = lengths[index] ?? 0;
    if (pointLength > length + EPSILON) {
      break;
    }
    sliced.push(points[index]!);
  }

  const tip = pointAtLength(points, lengths, length);
  const lastSliced = sliced[sliced.length - 1]!;
  if (distanceBetween(lastSliced, tip) > EPSILON) {
    sliced.push(tip);
  }
  return sliced;
}

export interface TraceAdvanceOptions {
  /** Maximum distance from the path that still counts as touching it. */
  readonly tolerance?: number;
  /** How far ahead along the path one pointer event may advance. */
  readonly lookahead?: number;
}

/**
 * Advances the traced distance toward the pointer, but only through samples
 * that are close to the pointer and reachable from the current position. A
 * finger that strays away simply pauses; nothing is ever erased.
 */
export function advanceAlongPath(
  points: readonly Point[],
  lengths: readonly number[],
  currentLength: number,
  target: Point,
  options: TraceAdvanceOptions = {},
): number {
  const tolerance = options.tolerance ?? 10;
  const lookahead = options.lookahead ?? 22;
  let furthest = currentLength;

  for (let index = 0; index < points.length; index += 1) {
    const sampleLength = lengths[index] ?? 0;
    if (sampleLength <= currentLength + EPSILON) {
      continue;
    }
    if (sampleLength > currentLength + lookahead + EPSILON) {
      break;
    }
    if (distanceBetween(points[index]!, target) <= tolerance) {
      furthest = sampleLength;
    }
  }

  return furthest;
}

/**
 * Lets the child start at the beginning or put the finger back near the tip,
 * so lifting the hand halfway through never feels like losing progress.
 */
export function canStartTrace(
  points: readonly Point[],
  lengths: readonly number[],
  currentLength: number,
  target: Point,
  tolerance = 13,
): boolean {
  const behind = currentLength - 10;

  for (let index = 0; index < points.length; index += 1) {
    const sampleLength = lengths[index] ?? 0;
    if (sampleLength < behind) {
      continue;
    }
    if (sampleLength > currentLength + 10 + EPSILON) {
      break;
    }
    if (distanceBetween(points[index]!, target) <= tolerance) {
      return true;
    }
  }

  return false;
}

export function touchToleranceFor(width: number): number {
  if (!Number.isFinite(width) || width <= 0) {
    return 10;
  }
  // Around 44 CSS pixels of finger tolerance, converted to the 0–100 board.
  return Math.max(9, Math.min(16, (44 / width) * 100));
}
