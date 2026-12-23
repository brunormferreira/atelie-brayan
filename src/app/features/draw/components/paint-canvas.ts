import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import { AudioService } from '../../../core/audio/audio.service';
import { Point } from '../../../core/models/geometry';
import { WHITE } from '../../../core/models/paint-color';
import { canvasToDataUrl } from '../../../core/utils/canvas';
import { createId } from '../../../core/utils/id';
import { DrawTool, Stroke } from '../models/drawing';
import { StudioStore } from '../state/studio.store';

const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
const SWEEP_DURATION = 680;
const SWEEP_COLORS = ['#ff7a7a', '#ffd166', '#4ed6b8', '#63a4ff', '#a78bfa'] as const;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

@Component({
  selector: 'app-paint-canvas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #shell
      class="canvas-shell"
      [class.canvas-shell--empty]="!store.hasArtwork() && !sweeping()"
      [class.canvas-shell--wiping]="sweeping()"
    >
      <canvas
        #canvas
        role="img"
        aria-label="Quadro de desenho. Use o dedo ou o mouse para pintar."
        (pointerdown)="onPointerDown($event)"
        (pointermove)="onPointerMove($event)"
        (pointerup)="onPointerUp($event)"
        (pointercancel)="onPointerUp($event)"
        (contextmenu)="$event.preventDefault()"
      ></canvas>

      @if (!store.hasArtwork() && !sweeping()) {
        <div class="empty-hint" aria-hidden="true">
          <span class="empty-hint__emoji">🖍️</span>
          <strong>Toque e pinte!</strong>
          <span>O quadro é todo seu</span>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
      min-height: 0;
      height: 100%;
    }

    .canvas-shell {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #fff;
      border-radius: 26px;
      box-shadow: inset 0 0 0 1px rgba(51, 48, 77, 0.06);
      isolation: isolate;
    }

    canvas {
      display: block;
      width: 100%;
      height: 100%;
      touch-action: none;
      cursor: crosshair;
    }

    .canvas-shell--wiping canvas {
      cursor: progress;
    }

    .empty-hint {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      align-items: center;
      justify-content: center;
      color: var(--muted);
      text-align: center;
      pointer-events: none;
      animation: hint-in 600ms var(--ease-out) 300ms both;
    }

    .empty-hint__emoji {
      font-size: clamp(3rem, 9vw, 4.4rem);
      line-height: 1;
      animation: float-soft 3.2s ease-in-out infinite;
      --rot: -8deg;
    }

    .empty-hint strong {
      margin-top: 8px;
      font-family: var(--font-display);
      font-size: clamp(1.35rem, 3vw, 1.8rem);
      font-weight: 800;
      color: var(--ink-soft);
    }

    .empty-hint span:last-child {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--muted);
    }

    @keyframes hint-in {
      from {
        opacity: 0;
        transform: scale(0.94);
      }
    }
  `,
})
export class PaintCanvas implements OnDestroy {
  protected readonly store = inject(StudioStore);
  private readonly audio = inject(AudioService);

  private readonly shellRef = viewChild.required<ElementRef<HTMLElement>>('shell');
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  private context: CanvasRenderingContext2D | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private cssWidth = 0;
  private cssHeight = 0;
  private dpr = 1;

  private activePointerId: number | null = null;
  private livePoints: Point[] = [];
  private liveHue = 0;
  private liveDistance = 0;
  private liveTool: DrawTool = 'brush';
  private liveColor = '#000000';
  private liveWidth = 0.02;
  private lastPoint: Point | null = null;

  /** True while the left-to-right clear sweep is playing. */
  protected readonly sweeping = signal(false);
  private sweepStrokes: readonly Stroke[] = [];
  private sweepProgress = 0;
  private sweepFrame: number | null = null;
  private sweepResolve: (() => void) | null = null;

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      this.context = canvas.getContext('2d');
      this.observeResize();
      this.resize();
    });

    effect(() => {
      this.store.strokes();
      if (this.context && !this.sweeping()) {
        this.renderAll();
      }
    });
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    if (this.sweepFrame !== null) {
      cancelAnimationFrame(this.sweepFrame);
      this.sweepFrame = null;
    }
    this.sweeping.set(false);
    this.sweepStrokes = [];
    const resolve = this.sweepResolve;
    this.sweepResolve = null;
    resolve?.();
  }

  capture(): string | null {
    const canvas = this.canvasRef().nativeElement;
    if (!canvas.width || !canvas.height) {
      return null;
    }

    try {
      return canvasToDataUrl(canvas, {
        maxSize: 1400,
        type: 'image/jpeg',
        quality: 0.88,
        background: WHITE,
      });
    } catch {
      return null;
    }
  }

  /**
   * Clears the board with a playful line sweeping from left to right. The
   * clear is committed immediately so undo and autosave never race the
   * animation; the renderer then wipes a cached snapshot of the strokes.
   */
  async sweepClear(): Promise<void> {
    if (!this.store.hasArtwork() || this.sweeping()) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !this.context || this.cssWidth < 2 || this.cssHeight < 2) {
      this.store.clear();
      return;
    }

    this.sweepStrokes = this.store.strokes();
    this.sweepProgress = 0;
    this.sweeping.set(true);
    this.store.clear();
    this.renderSweep(0);

    await new Promise<void>((resolve) => {
      this.sweepResolve = resolve;
      const startedAt = performance.now();

      const tick = (now: number) => {
        this.sweepProgress = Math.min(1, Math.max(0, (now - startedAt) / SWEEP_DURATION));
        this.renderSweep(this.sweepProgress);

        if (this.sweepProgress >= 1) {
          this.finishSweep();
          return;
        }

        this.sweepFrame = requestAnimationFrame(tick);
      };

      this.sweepFrame = requestAnimationFrame(tick);
    });
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.sweeping() || this.activePointerId !== null || event.button > 0) {
      return;
    }

    const point = this.toPoint(event);
    if (!point) {
      return;
    }

    const tool = this.store.tool();

    if (tool === 'stamp') {
      this.audio.play('stamp');
      this.store.addStroke({
        id: createId('stamp'),
        tool: 'stamp',
        color: this.store.color(),
        width: this.store.strokeWidth(),
        points: [point],
        stamp: this.store.stamp().char,
        rotation: Math.random() * 70 - 35,
      });
      return;
    }

    event.preventDefault();
    this.activePointerId = event.pointerId;
    this.canvasRef().nativeElement.setPointerCapture(event.pointerId);

    this.livePoints = [point];
    this.lastPoint = point;
    this.liveHue = Math.random() * 360;
    this.liveDistance = 0;
    this.liveTool = tool;
    this.liveColor = this.store.color();
    this.liveWidth = this.store.strokeWidth();
    this.drawLiveDot(point);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (event.pointerId !== this.activePointerId) {
      return;
    }

    const point = this.toPoint(event);
    if (!point || !this.lastPoint) {
      return;
    }

    const last = this.lastPoint;
    const dx = (point.x - last.x) * this.cssWidth;
    const dy = (point.y - last.y) * this.cssHeight;
    const distance = Math.hypot(dx, dy);

    if (distance < 1.2) {
      return;
    }

    this.liveDistance += distance;
    this.livePoints.push(point);
    this.drawLiveSegment(last, point);
    this.lastPoint = point;
  }

  protected onPointerUp(event: PointerEvent): void {
    if (event.pointerId !== this.activePointerId) {
      return;
    }

    const canvas = this.canvasRef().nativeElement;
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    this.activePointerId = null;
    this.lastPoint = null;

    if (this.livePoints.length === 0) {
      return;
    }

    const stroke: Stroke = {
      id: createId('stroke'),
      tool: this.liveTool,
      color: this.liveColor,
      width: this.liveWidth,
      points: this.livePoints,
      hue: this.liveHue,
    };

    this.livePoints = [];
    this.store.addStroke(stroke);
  }

  private observeResize(): void {
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.shellRef().nativeElement);
  }

  private resize(): void {
    const canvas = this.canvasRef().nativeElement;
    const shell = this.shellRef().nativeElement;
    const rect = shell.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    if (rect.width < 2 || rect.height < 2) {
      return;
    }

    if (
      Math.abs(rect.width - this.cssWidth) < 0.5 &&
      Math.abs(rect.height - this.cssHeight) < 0.5 &&
      dpr === this.dpr
    ) {
      return;
    }

    this.cssWidth = rect.width;
    this.cssHeight = rect.height;
    this.dpr = dpr;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    this.context = canvas.getContext('2d');
    this.renderCurrent();
  }

  private renderCurrent(): void {
    if (this.sweeping()) {
      this.renderSweep(this.sweepProgress);
      return;
    }
    this.renderAll();
  }

  private renderAll(): void {
    const context = this.context;
    if (!context) {
      return;
    }

    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, this.cssWidth, this.cssHeight);

    for (const stroke of this.store.strokes()) {
      this.drawStroke(stroke, context);
    }
  }

  private renderSweep(progress: number): void {
    const context = this.context;
    if (!context) {
      return;
    }

    const width = this.cssWidth;
    const height = this.cssHeight;
    const minDimension = Math.min(width, height);
    const lineWidth = Math.max(20, minDimension * 0.064);
    const pad = lineWidth * 0.75;
    const frontX = -pad + easeInOutCubic(progress) * (width + pad * 2);
    const top = height * 0.055;
    const bottom = height * 0.945;

    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, width, height);

    // Everything to the right of the sweeping line is still on the paper.
    context.save();
    context.beginPath();
    context.rect(frontX, 0, width - frontX, height);
    context.clip();
    for (const stroke of this.sweepStrokes) {
      this.drawStroke(stroke, context);
    }
    context.restore();

    if (frontX - lineWidth >= width) {
      return;
    }

    // Soft rainbow glow left behind by the line for a moment.
    const trailWidth = Math.max(64, width * 0.16);
    const trailStart = Math.max(0, frontX - trailWidth);
    const trailEnd = Math.min(width, Math.max(0, frontX));
    if (trailEnd > trailStart) {
      const trail = context.createLinearGradient(trailStart, 0, trailEnd, 0);
      trail.addColorStop(0, 'rgba(167, 139, 250, 0)');
      trail.addColorStop(0.55, 'rgba(143, 216, 255, 0.14)');
      trail.addColorStop(1, 'rgba(255, 209, 102, 0.26)');
      context.fillStyle = trail;
      context.fillRect(trailStart, 0, trailEnd - trailStart, height);
    }

    // Wavy rainbow squeegee line.
    const wave = (offset: number, phaseShift: number): void => {
      const steps = 16;
      context.beginPath();
      for (let index = 0; index <= steps; index += 1) {
        const t = index / steps;
        const y = top + (bottom - top) * t;
        const wobble =
          Math.sin(t * Math.PI * 3 + progress * Math.PI * 4 + phaseShift) * lineWidth * 0.16;
        const x = frontX + offset + wobble;
        if (index === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.stroke();
    };

    const rainbow = context.createLinearGradient(0, top, 0, bottom);
    rainbow.addColorStop(0, '#ff7a7a');
    rainbow.addColorStop(0.24, '#ffd166');
    rainbow.addColorStop(0.48, '#4ed6b8');
    rainbow.addColorStop(0.74, '#63a4ff');
    rainbow.addColorStop(1, '#a78bfa');

    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.globalAlpha = 0.94;
    context.strokeStyle = rainbow;
    context.lineWidth = lineWidth;
    wave(0, 0);
    context.globalAlpha = 0.9;
    context.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    context.lineWidth = lineWidth * 0.28;
    wave(0, 0);
    context.restore();

    // A trail of little stars popping off behind the line.
    context.save();
    for (let index = 0; index < 16; index += 1) {
      const life = (progress * 1.9 + index * 0.13) % 1;
      const lane = (index * 0.6180339887) % 1;
      const size = lineWidth * (0.14 + (index % 4) * 0.055) * (1 - life);
      if (size < 0.9) {
        continue;
      }
      const x = frontX - lineWidth * 0.5 - life * lineWidth * 3.4;
      const y = top + (bottom - top) * (0.06 + lane * 0.88);
      context.globalAlpha = (1 - life) * 0.95;
      this.drawSparkle(x, y, size, index, context);
    }
    context.restore();
  }

  private finishSweep(): void {
    this.sweepFrame = null;
    this.sweepStrokes = [];
    this.sweeping.set(false);
    this.renderAll();

    const resolve = this.sweepResolve;
    this.sweepResolve = null;
    resolve?.();
  }

  private drawSparkle(
    x: number,
    y: number,
    size: number,
    index: number,
    context: CanvasRenderingContext2D,
  ): void {
    context.save();
    context.translate(x, y);
    context.rotate((index * 37.5 * Math.PI) / 180);
    context.fillStyle = SWEEP_COLORS[index % SWEEP_COLORS.length];
    context.beginPath();
    for (let point = 0; point < 8; point += 1) {
      const radius = point % 2 === 0 ? size : size * 0.38;
      const angle = (point * Math.PI) / 4;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (point === 0) {
        context.moveTo(px, py);
      } else {
        context.lineTo(px, py);
      }
    }
    context.closePath();
    context.fill();
    context.restore();
  }

  private drawStroke(stroke: Stroke, context: CanvasRenderingContext2D): void {
    const minDimension = Math.min(this.cssWidth, this.cssHeight);
    const lineWidth = Math.max(1, stroke.width * minDimension);

    if (stroke.tool === 'stamp') {
      const point = stroke.points[0];
      if (!point) {
        return;
      }

      context.save();
      context.translate(point.x * this.cssWidth, point.y * this.cssHeight);
      context.rotate(((stroke.rotation ?? 0) * Math.PI) / 180);
      context.font = `${lineWidth}px ${EMOJI_FONT}`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(stroke.stamp ?? '⭐', 0, 0);
      context.restore();
      return;
    }

    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = lineWidth;

    if (stroke.tool === 'rainbow') {
      this.drawRainbow(stroke.points, stroke.hue ?? 0, context);
    } else {
      context.strokeStyle = stroke.tool === 'eraser' ? WHITE : stroke.color;
      context.fillStyle = context.strokeStyle;
      this.strokePath(stroke.points, context);
    }

    context.restore();
  }

  private drawLiveDot(point: Point): void {
    const context = this.context;
    if (!context) {
      return;
    }

    const stroke: Stroke = {
      id: 'preview',
      tool: this.liveTool,
      color: this.liveColor,
      width: this.liveWidth,
      points: [point],
      hue: this.liveHue,
    };

    this.drawStroke(stroke, context);
  }

  private drawLiveSegment(from: Point, to: Point): void {
    const context = this.context;
    if (!context) {
      return;
    }

    const tool = this.liveTool;
    const minDimension = Math.min(this.cssWidth, this.cssHeight);

    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = Math.max(1, this.liveWidth * minDimension);

    if (tool === 'rainbow') {
      const hue = (this.liveHue + this.liveDistance * 0.9) % 360;
      context.strokeStyle = `hsl(${hue} 90% 58%)`;
    } else {
      context.strokeStyle = tool === 'eraser' ? WHITE : this.liveColor;
    }

    context.beginPath();
    context.moveTo(from.x * this.cssWidth, from.y * this.cssHeight);
    context.lineTo(to.x * this.cssWidth, to.y * this.cssHeight);
    context.stroke();
    context.restore();
  }

  private drawRainbow(
    points: readonly Point[],
    seed: number,
    context: CanvasRenderingContext2D,
  ): void {
    if (points.length === 1) {
      const point = points[0];
      context.fillStyle = `hsl(${seed % 360} 90% 58%)`;
      context.beginPath();
      context.arc(
        point.x * this.cssWidth,
        point.y * this.cssHeight,
        context.lineWidth / 2,
        0,
        Math.PI * 2,
      );
      context.fill();
      return;
    }

    let distance = 0;
    for (let index = 1; index < points.length; index += 1) {
      const from = points[index - 1];
      const to = points[index];
      const fromX = from.x * this.cssWidth;
      const fromY = from.y * this.cssHeight;
      const toX = to.x * this.cssWidth;
      const toY = to.y * this.cssHeight;
      distance += Math.hypot(toX - fromX, toY - fromY);

      context.strokeStyle = `hsl(${(seed + distance * 0.9) % 360} 90% 58%)`;
      context.beginPath();
      context.moveTo(fromX, fromY);
      context.lineTo(toX, toY);
      context.stroke();
    }
  }

  private strokePath(points: readonly Point[], context: CanvasRenderingContext2D): void {
    if (points.length === 1) {
      const point = points[0];
      context.beginPath();
      context.arc(
        point.x * this.cssWidth,
        point.y * this.cssHeight,
        context.lineWidth / 2,
        0,
        Math.PI * 2,
      );
      context.fill();
      return;
    }

    const toX = (point: Point) => point.x * this.cssWidth;
    const toY = (point: Point) => point.y * this.cssHeight;

    context.beginPath();
    context.moveTo(toX(points[0]), toY(points[0]));

    for (let index = 1; index < points.length - 1; index += 1) {
      const current = points[index];
      const next = points[index + 1];
      const midX = (toX(current) + toX(next)) / 2;
      const midY = (toY(current) + toY(next)) / 2;
      context.quadraticCurveTo(toX(current), toY(current), midX, midY);
    }

    const last = points[points.length - 1];
    context.lineTo(toX(last), toY(last));
    context.stroke();
  }

  private toPoint(event: PointerEvent): Point | null {
    const rect = this.canvasRef().nativeElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return null;
    }

    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    };
  }
}
