import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ExerciseEditorAnimation {
  asset: string;
  primary: string;
  secondary: string;
  support: string;
}

type DecodedFrame = { image: CanvasImageSource & { close?: () => void }; duration?: number };
type DecoderTrack = { frameCount?: number };
type Decoder = {
  tracks: { ready?: Promise<unknown>; selectedTrack?: DecoderTrack };
  decode: (options: { frameIndex: number }) => Promise<DecodedFrame>;
  close?: () => void;
};

@Component({
  selector: 'app-exercise-editor',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './exercise-editor.component.html',
  styleUrl: './exercise-editor.component.scss'
})
export class ExerciseEditorComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) animation!: ExerciseEditorAnimation;
  @Input() title = 'Exercise animation';
  @Output() loaded = new EventEmitter<void>();
  @ViewChild('frameCanvas', { static: true }) private canvas?: ElementRef<HTMLCanvasElement>;
  private readonly changeDetector = inject(ChangeDetectorRef);
  private decoder?: Decoder;
  private frameImage?: CanvasImageSource & { close?: () => void };
  private animationFrame?: number;
  private abortController?: AbortController;
  private lastPaint = 0;
  private paintSequence = 0;
  private viewReady = false;
  private imageUrl = '';

  loading = true;
  supported = true;
  error = '';
  playing = true;
  speed = 1;
  frameIndex = 0;
  frameCount = 1;
  zoom = 1;
  progress = 0;

  ngAfterViewInit(): void {
    this.viewReady = true;
    void this.loadAnimation();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['animation'] && this.viewReady) void this.loadAnimation();
  }

  ngOnDestroy(): void {
    this.stopLoop();
    this.abortController?.abort();
    this.decoder?.close?.();
    this.frameImage?.close?.();
  }

  togglePlayback(): void {
    this.playing = !this.playing;
    if (this.playing) this.startLoop();
  }

  setSpeed(value: string): void {
    this.speed = Number(value);
  }

  seek(value: string): void {
    const frame = Math.max(0, Math.min(this.frameCount - 1, Number(value)));
    this.frameIndex = frame;
    this.progress = this.frameCount > 1 ? frame / (this.frameCount - 1) : 0;
    void this.paintFrame(frame);
  }

  zoomBy(delta: number): void {
    this.zoom = Math.max(.75, Math.min(2.1, Number((this.zoom + delta).toFixed(2))));
    this.paintCanvas();
  }

  resetView(): void {
    this.zoom = 1;
    this.seek('0');
  }

  downloadFrame(): void {
    const canvas = this.canvas?.nativeElement;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${this.animation.asset}-frame-${String(this.frameIndex + 1).padStart(3, '0')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  private async loadAnimation(): Promise<void> {
    this.stopLoop();
    this.decoder?.close?.();
    this.frameImage?.close?.();
    this.decoder = undefined;
    this.loading = true;
    this.error = '';
    this.frameIndex = 0;
    this.progress = 0;
    this.imageUrl = `assets/visuals/gym/openreps/${this.animation.asset}.webp`;
    const ImageDecoderCtor = (window as Window & { ImageDecoder?: new (options: { data: ArrayBuffer; type: string }) => Decoder }).ImageDecoder;
    if (!ImageDecoderCtor) {
      this.supported = false;
      this.loading = false;
      this.error = 'Frame controls need a browser with animated WebP decoding. The original animation remains available in the lesson.';
      this.changeDetector.markForCheck();
      return;
    }
    this.supported = true;
    this.abortController = new AbortController();
    try {
      const response = await fetch(this.imageUrl, { signal: this.abortController.signal, cache: 'force-cache' });
      if (!response.ok) throw new Error(`Animation request failed (${response.status})`);
      this.decoder = new ImageDecoderCtor({ data: await response.arrayBuffer(), type: 'image/webp' });
      await this.decoder.tracks.ready;
      this.frameCount = Math.max(1, this.decoder.tracks.selectedTrack?.frameCount ?? 1);
      await this.paintFrame(0);
      this.loading = false;
      this.loaded.emit();
      this.changeDetector.markForCheck();
      this.startLoop();
    } catch (error) {
      if ((error as { name?: string }).name === 'AbortError') return;
      this.loading = false;
      this.error = 'The controlled animation could not be decoded on this device.';
      this.changeDetector.markForCheck();
    }
  }

  private async paintFrame(frame: number): Promise<void> {
    if (!this.decoder) return;
    const sequence = ++this.paintSequence;
    try {
      const decoded = await this.decoder.decode({ frameIndex: frame });
      if (sequence !== this.paintSequence) { decoded.image.close?.(); return; }
      this.frameImage?.close?.();
      this.frameImage = decoded.image;
      this.paintCanvas();
    } catch {
      this.error = 'A frame could not be decoded.';
      this.changeDetector.markForCheck();
    }
  }

  private paintCanvas(): void {
    const canvas = this.canvas?.nativeElement;
    if (!canvas || !this.frameImage) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const width = canvas.clientWidth * window.devicePixelRatio;
    const height = canvas.clientHeight * window.devicePixelRatio;
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(width / 2, height / 2);
    context.scale(this.zoom, this.zoom);
    const imageWidth = (this.frameImage as { displayWidth?: number; width?: number }).displayWidth ?? (this.frameImage as { width?: number }).width ?? width;
    const imageHeight = (this.frameImage as { displayHeight?: number; height?: number }).displayHeight ?? (this.frameImage as { height?: number }).height ?? height;
    const scale = Math.min(width / imageWidth, height / imageHeight) * .88;
    context.drawImage(this.frameImage, -imageWidth * scale / 2, -imageHeight * scale / 2, imageWidth * scale, imageHeight * scale);
    context.restore();
  }

  private startLoop(): void {
    this.stopLoop();
    if (!this.playing || !this.decoder || this.frameCount < 2) return;
    const tick = (timestamp: number): void => {
      if (!this.playing) return;
      if (timestamp - this.lastPaint > 90 / this.speed) {
        this.lastPaint = timestamp;
        const next = (this.frameIndex + 1) % this.frameCount;
        this.frameIndex = next;
        this.progress = this.frameCount > 1 ? next / (this.frameCount - 1) : 0;
        this.changeDetector.markForCheck();
        void this.paintFrame(next);
      }
      this.animationFrame = requestAnimationFrame(tick);
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.animationFrame !== undefined) cancelAnimationFrame(this.animationFrame);
    this.animationFrame = undefined;
  }
}
