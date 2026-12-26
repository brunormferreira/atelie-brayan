import {
  advanceAlongPath,
  buildTrail,
  canStartTrace,
  cumulativeLengths,
  distanceBetween,
  pointAtLength,
  Point,
  slicePath,
  smoothPathPoints,
  touchToleranceFor,
} from './trace-path';

function linePoints(step = 5): Point[] {
  return Array.from({ length: 100 / step + 1 }, (_, index) => ({ x: index * step, y: 0 }));
}

describe('geometria do caminho', () => {
  it('mede distâncias e comprimentos acumulados', () => {
    expect(distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
    expect(cumulativeLengths(linePoints(50))).toEqual([0, 50, 100]);

    const trail = buildTrail(linePoints(50));
    expect(trail.total).toBe(100);
    expect(trail.points).toHaveLength(3);
  });

  it('suaviza os pontos mantendo as pontas e o tabuleiro 0–100', () => {
    const waypoints: Point[] = [
      { x: 12, y: 58 },
      { x: 30, y: 44 },
      { x: 50, y: 60 },
      { x: 70, y: 44 },
      { x: 88, y: 50 },
    ];
    const smoothed = smoothPathPoints(waypoints, 6);

    expect(smoothed).toHaveLength((waypoints.length - 1) * 6 + 1);
    expect(smoothed[0]).toEqual(waypoints[0]);
    expect(smoothed.at(-1)).toEqual(waypoints.at(-1));
    for (const point of smoothed) {
      expect(point.x).toBeGreaterThanOrEqual(0);
      expect(point.x).toBeLessThanOrEqual(100);
      expect(point.y).toBeGreaterThanOrEqual(0);
      expect(point.y).toBeLessThanOrEqual(100);
    }
    expect(smoothPathPoints(waypoints.slice(0, 2), 6)).toEqual(waypoints.slice(0, 2));
  });

  it('encontra o ponto e o trecho na distância pedida', () => {
    const points = linePoints(25);
    const trail = buildTrail(points);

    expect(pointAtLength(trail.points, trail.lengths, -5)).toEqual({ x: 0, y: 0 });
    expect(pointAtLength(trail.points, trail.lengths, 30)).toEqual({ x: 30, y: 0 });
    expect(pointAtLength(trail.points, trail.lengths, 500)).toEqual({ x: 100, y: 0 });

    expect(slicePath(trail.points, trail.lengths, 0)).toEqual([{ x: 0, y: 0 }]);
    expect(slicePath(trail.points, trail.lengths, 30)).toEqual([
      { x: 0, y: 0 },
      { x: 25, y: 0 },
      { x: 30, y: 0 },
    ]);
    expect(slicePath(trail.points, trail.lengths, 50)).toEqual([
      { x: 0, y: 0 },
      { x: 25, y: 0 },
      { x: 50, y: 0 },
    ]);
    expect(slicePath(trail.points, trail.lengths, 200)).toEqual(points);
  });

  it('avança só perto do dedo, do trecho atual e sem pular o olhar à frente', () => {
    const points = linePoints(5);
    const trail = buildTrail(points);

    // Nada acontece se o dedo estiver longe da linha.
    expect(advanceAlongPath(trail.points, trail.lengths, 0, { x: 20, y: 40 })).toBe(0);

    // Perto da linha, avança só dentro da janela de olhar à frente.
    expect(
      advanceAlongPath(
        trail.points,
        trail.lengths,
        0,
        { x: 20, y: 4 },
        {
          tolerance: 10,
          lookahead: 24,
        },
      ),
    ).toBe(20);

    expect(
      advanceAlongPath(
        trail.points,
        trail.lengths,
        20,
        { x: 50, y: 0 },
        {
          tolerance: 10,
          lookahead: 25,
        },
      ),
    ).toBe(45);

    // Nunca volta para trás, mesmo tocando o começo do caminho.
    expect(
      advanceAlongPath(
        trail.points,
        trail.lengths,
        45,
        { x: 0, y: 0 },
        {
          tolerance: 10,
          lookahead: 25,
        },
      ),
    ).toBe(45);
  });

  it('permite começar no início ou retomar perto de onde parou', () => {
    const trail = buildTrail(linePoints(5));

    expect(canStartTrace(trail.points, trail.lengths, 0, { x: 2, y: 3 })).toBe(true);
    expect(canStartTrace(trail.points, trail.lengths, 0, { x: 45, y: 0 })).toBe(false);

    expect(canStartTrace(trail.points, trail.lengths, 50, { x: 46, y: 2 })).toBe(true);
    expect(canStartTrace(trail.points, trail.lengths, 50, { x: 20, y: 0 })).toBe(false);
  });

  it('calcula uma tolerância de toque generosa para o tabuleiro', () => {
    expect(touchToleranceFor(0)).toBe(10);
    expect(touchToleranceFor(Number.NaN)).toBe(10);
    expect(touchToleranceFor(500)).toBe(9);
    expect(touchToleranceFor(275)).toBe(16);
    expect(touchToleranceFor(320)).toBeCloseTo(13.75);
  });
});
