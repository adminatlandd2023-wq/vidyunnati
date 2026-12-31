import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  signal,
} from '@angular/core';
import type * as ThreeTypes from 'three';
import { Course } from '../../core/models';

interface ShelfBox {
  group: ThreeTypes.Group;
  front: ThreeTypes.Mesh<ThreeTypes.BoxGeometry, ThreeTypes.MeshStandardMaterial[]>;
  coverMaterial: ThreeTypes.MeshStandardMaterial;
  sideCoverMaterial: ThreeTypes.MeshStandardMaterial;
  spineMaterial: ThreeTypes.MeshStandardMaterial;
  edgeMaterial: ThreeTypes.MeshStandardMaterial;
  index: number;
  targetPosition: ThreeTypes.Vector3;
  targetRotationX: number;
  targetRotationY: number;
  targetScale: ThreeTypes.Vector3;
  targetLift: number;
  travelPhase: 'idle' | 'retract' | 'slide' | 'arrive';
}

@Component({
  selector: 'app-course-shelf-3d',
  standalone: true,
  imports: [CommonModule],
  template: '<canvas #canvas class="course-shelf-3d__canvas" aria-hidden="true"></canvas><div *ngIf="!hasWebGl() && courses[selectedIndex] as course" class="course-shelf-3d__fallback" aria-hidden="true"><img [src]="course.icon || course.image" alt=""></div><p *ngIf="webGlFailed()" class="course-shelf-3d__fallback-note" role="status">The 3D shelf is unavailable here. Use the course arrows below to browse, then choose Open this course.</p>',
  styleUrl: './course-shelf-3d.component.scss',
})
export class CourseShelf3dComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() courses: Course[] = [];
  @Input() selectedIndex = 0;
  @Input() hoveredIndex = -1;
  @Input() opening = false;
  @Output() readonly courseSelected = new EventEmitter<number>();
  @Output() readonly courseHovered = new EventEmitter<number>();
  @Output() readonly courseClicked = new EventEmitter<number>();
  @ViewChild('canvas', { static: true }) private canvasRef!: ElementRef<HTMLCanvasElement>;

  private three?: typeof import('three');
  private scene?: ThreeTypes.Scene;
  private camera?: ThreeTypes.PerspectiveCamera;
  private renderer?: ThreeTypes.WebGLRenderer;
  private resizeObserver?: ResizeObserver;
  private intersectionObserver?: IntersectionObserver;
  private animationFrame = 0;
  private lastFrame = 0;
  private isVisible = true;
  private isDestroyed = false;
  private boxes: ShelfBox[] = [];
  readonly hasWebGl = signal(false);
  readonly webGlFailed = signal(false);
  private raycaster?: ThreeTypes.Raycaster;
  private pointer?: ThreeTypes.Vector2;
  private hoverTimer?: ReturnType<typeof setTimeout>;
  private pendingHoverIndex = -1;
  private pointerCourseIndex = -1;
  private pointerCoverX = 0.5;
  private pointerCoverY = 0.5;
  private hitMeshes: ThreeTypes.Object3D[] = [];
  private textureLoader?: ThreeTypes.TextureLoader;
  private readonly textures = new Map<string, ThreeTypes.Texture>();
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  ngAfterViewInit(): void {
    void this.initializeScene();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.canvasRef.nativeElement.parentElement!);
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.isVisible = entry.isIntersecting;
      if (this.isVisible) this.startFrameLoop();
      else {
        cancelAnimationFrame(this.animationFrame);
        this.animationFrame = 0;
      }
    }, { threshold: 0.01 });
    this.intersectionObserver.observe(this.canvasRef.nativeElement);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['courses'] && this.hasWebGl()) this.rebuildBoxes();
    else if ((changes['selectedIndex'] || changes['hoveredIndex'] || changes['opening']) && this.hasWebGl()) {
      if (changes['selectedIndex'] && !changes['selectedIndex'].firstChange && !this.reducedMotion) {
        const previousIndex = changes['selectedIndex'].previousValue as number;
        for (const box of this.boxes) {
          if (box.index === previousIndex || box.index === this.selectedIndex) {
            // Keep the printed cover visible while a book travels to the center.
            box.travelPhase = 'retract';
            if (box.index === this.selectedIndex) box.front.material[4] = box.coverMaterial;
          } else {
            box.travelPhase = 'idle';
            box.front.material[4] = box.spineMaterial;
          }
        }
      }
      this.updateTargets();
    }
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;
    if (this.hoverTimer) clearTimeout(this.hoverTimer);
    const THREE = this.three;
    cancelAnimationFrame(this.animationFrame);
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    for (const box of this.boxes) {
      box.group.traverse((object) => {
        if (THREE && object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    }
    this.disposeTextures();
    this.renderer?.dispose();
  }

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!this.hasWebGl() || event.pointerType === 'touch') return;
    const hit = this.pickHit(event);
    const courseIndex = hit?.object.userData['courseIndex'];
    const index = typeof courseIndex === 'number' ? courseIndex : -1;
    this.pointerCourseIndex = index;
    if (index === this.selectedIndex && hit?.uv) {
      this.pointerCoverX = hit.uv.x;
      this.pointerCoverY = hit.uv.y;
      if (index === this.hoveredIndex) this.updateTargets();
    }
    if (index === this.hoveredIndex && !this.hoverTimer) return;
    if (index === this.pendingHoverIndex && this.hoverTimer) return;
    if (this.hoverTimer) clearTimeout(this.hoverTimer);
    this.pendingHoverIndex = index;
    this.hoverTimer = setTimeout(() => {
      this.hoverTimer = undefined;
      if (this.pendingHoverIndex !== this.hoveredIndex) this.courseHovered.emit(this.pendingHoverIndex);
    }, 90);
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    if (this.hoverTimer) clearTimeout(this.hoverTimer);
    this.hoverTimer = undefined;
    this.pendingHoverIndex = -1;
    this.pointerCourseIndex = -1;
    if (this.hoveredIndex !== -1) this.courseHovered.emit(-1);
  }

  @HostListener('pointerdown', ['$event'])
  onPointerDown(event: PointerEvent): void {
    if (!this.hasWebGl()) return;
    const index = this.pickIndex(event);
    if (index < 0) return;
    if (index === this.selectedIndex) this.courseClicked.emit(index);
    else this.courseSelected.emit(index);
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.courses.length) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.courseSelected.emit(this.selectedIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.courseSelected.emit(this.selectedIndex + 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.courseSelected.emit(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.courseSelected.emit(this.courses.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.courseClicked.emit(this.selectedIndex);
    }
  }

  private async initializeScene(): Promise<void> {
    const canvas = this.canvasRef.nativeElement;
    let THREE: typeof import('three');
    try {
      THREE = await import('three');
      if (this.isDestroyed) return;
      this.three = THREE;
      this.raycaster = new THREE.Raycaster();
      this.pointer = new THREE.Vector2();
      this.textureLoader = new THREE.TextureLoader();
      this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      this.hasWebGl.set(true);
    } catch {
      if (!this.isDestroyed) this.webGlFailed.set(true);
      return;
    }
    if (!this.renderer) return;

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    this.camera.position.set(0, 0.55, 7.2);
    this.camera.lookAt(0, 0.15, 0);

    this.scene.add(new THREE.HemisphereLight(0xfff7e7, 0x726e78, 2.05));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(-4, 7, 9);
    this.scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xc6d7ff, 1.15);
    fillLight.position.set(5, 2, 4);
    this.scene.add(fillLight);

    this.rebuildBoxes();
    this.resize();
    this.startFrameLoop();
  }

  private rebuildBoxes(): void {
    const THREE = this.three;
    if (!this.scene || !THREE) return;
    const scene = this.scene;
    this.disposeTextures();
    for (const box of this.boxes) {
      this.scene.remove(box.group);
      box.group.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    }
    this.boxes = [];
    this.hitMeshes.length = 0;
    this.courses.forEach((course, index) => {
      const group = new THREE.Group();
      const width = 0.22;
      const height = 2.9;
      const depth = 0.18;
      const spineTexture = this.makeSpineTexture(course);
      const edgeTexture = this.makeBookEdgeTexture(course);
      const coverMaterial = new THREE.MeshStandardMaterial({ color: 0xf1eee7, roughness: 0.84, metalness: 0 });
      const sideCoverMaterial = new THREE.MeshStandardMaterial({ color: 0xf1eee7, roughness: 0.84, metalness: 0 });
      const faceSpineMaterial = new THREE.MeshStandardMaterial({ map: spineTexture, roughness: 0.82 });
      const caseMaterial = new THREE.MeshStandardMaterial({ color: 0x211e1b, roughness: 0.78 });
      const edgeMaterial = new THREE.MeshStandardMaterial({ map: edgeTexture, roughness: 0.9 });
      const topMaterial = new THREE.MeshStandardMaterial({ color: 0xeee9df, roughness: 0.93 });
      const materials = [edgeMaterial, edgeMaterial, topMaterial, caseMaterial, faceSpineMaterial, caseMaterial];
      const geometry = new THREE.BoxGeometry(width, height, depth);
      const mesh = new THREE.Mesh(geometry, materials);
      mesh.userData['courseIndex'] = index;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      this.hitMeshes.push(mesh);

      scene.add(group);
      this.boxes.push({
        group,
        front: mesh,
        coverMaterial,
        sideCoverMaterial,
        spineMaterial: faceSpineMaterial,
        edgeMaterial,
        index,
        targetPosition: new THREE.Vector3(),
        targetRotationX: 0,
        targetRotationY: 0,
        targetScale: new THREE.Vector3(1, 1, 1),
        targetLift: 0,
        travelPhase: 'idle',
      });
    });
    this.updateTargets();
  }

  private updateTargets(): void {
    const THREE = this.three;
    if (!THREE) return;
    const width = this.canvasRef.nativeElement.clientWidth || window.innerWidth;
    const aspect = width / Math.max(1, this.canvasRef.nativeElement.clientHeight || 1);
    const horizontalHalfView = aspect * 7.2 * Math.tan(THREE.MathUtils.degToRad(18));
    const availableCoursesPerSide = Math.min(11, Math.ceil((this.courses.length - 1) / 2));
    const spineWidth = (distance: number): number => 0.6 * (0.82 - (distance - 1) * 0.022);
    const spineX = (distance: number): number => {
      let position = 1.3 + 0.05 + spineWidth(distance) / 2;
      for (let inner = 1; inner < distance; inner++) position += spineWidth(inner) + 0.035;
      return position;
    };
    let visibleRadius = 1;
    for (let distance = 2; distance <= availableCoursesPerSide; distance++) {
      const projectedHalfView = horizontalHalfView * (1 + Math.min(1.3, distance * 0.11) / 7.2);
      if (spineX(distance) + spineWidth(distance) / 2 > projectedHalfView - 0.03) break;
      visibleRadius = distance;
    }
    for (const box of this.boxes) {
      const offset = this.relativeOffset(box.index);
      const distance = Math.abs(offset);
      const visibleOffset = Math.max(-visibleRadius, Math.min(visibleRadius, offset));
      const x = visibleOffset === 0 ? 0 : Math.sign(visibleOffset) * spineX(Math.abs(visibleOffset));
      const selected = offset === 0;
      const hovered = box.index === this.hoveredIndex;
      const openingScale = selected && this.opening ? 1.34 : 1;
      const shelfDepth = selected && this.opening ? 1.65 : -Math.min(1.3, distance * 0.11);
      const sideHeight = Math.max(1.65, 3.65 - Math.max(0, distance - 1) * 0.2);
      const sideHovered = hovered && !selected;
      const selectedHovered = hovered && selected && this.pointerCourseIndex === box.index;
      if (selected) {
        const texture = this.getCoverTexture(this.courses[box.index]);
        if (box.coverMaterial.map !== texture) {
          box.coverMaterial.map = texture;
          box.coverMaterial.needsUpdate = true;
        }
      } else if (distance <= 2) {
        // Show a narrow, full-height slice of each nearby cover on the book's
        // inward-facing board. Keep the spine artwork on the front face.
        const sideAspect = (0.18 * (distance === 1 ? 4.15 : 3.5)) / sideHeight;
        const texture = this.getCoverTexture(this.courses[box.index], sideAspect);
        if (box.sideCoverMaterial.map !== texture) {
          box.sideCoverMaterial.map = texture;
          box.sideCoverMaterial.needsUpdate = true;
        }
      }
      box.targetPosition.set(x, (selected ? 0 : -2.1 + sideHeight / 2) + (sideHovered ? 0.05 : 0), shelfDepth + (sideHovered ? 0.2 : 0));
      box.targetRotationX = selectedHovered ? (0.5 - this.pointerCoverY) * 0.2 : 0;
      box.targetRotationY = selected
        ? -0.06 + (selectedHovered ? (this.pointerCoverX - 0.5) * 0.24 : 0)
        : Math.sign(offset) * (distance === 1 ? 0.42 : Math.max(0.23, 0.34 - distance * 0.01));
      for (const face of [0, 1]) {
        if (box.front.material[face] === box.sideCoverMaterial) box.front.material[face] = box.edgeMaterial;
      }
      if (!selected && distance <= 2) box.front.material[offset < 0 ? 0 : 1] = box.sideCoverMaterial;
      if (box.travelPhase === 'idle') box.front.material[4] = selected ? box.coverMaterial : box.spineMaterial;
      const sideScale = (spineWidth(distance || 1) / 0.22) * (sideHovered ? 1.035 : 1);
      box.targetScale.set(
        selected ? 2.6 / 0.22 * openingScale : sideScale,
        selected ? 4.2 / 2.9 * openingScale : sideHeight / 2.9,
        selected ? 0.82 / 0.18 * openingScale : distance === 1 ? 4.15 : 3.5,
      );
      box.targetLift = sideHovered ? 0.08 : 0;
      box.front.visible = distance <= visibleRadius;
      box.group.visible = distance <= visibleRadius;
    }
  }

  private relativeOffset(index: number): number {
    const count = this.courses.length;
    if (!count) return 0;
    let offset = index - this.selectedIndex;
    if (offset > count / 2) offset -= count;
    if (offset < -count / 2) offset += count;
    return offset;
  }

  private makeCoverTexture(course: Course, faceAspect = 2.6 / 4.2): ThreeTypes.Texture {
    const THREE = this.three!;
    const key = faceAspect === 2.6 / 4.2 ? `cover:${course.id}` : `cover:${course.id}:${faceAspect.toFixed(3)}`;
    const texture = this.textureLoader!.load(course.icon || course.image, (loadedTexture) => {
      const image = loadedTexture.image as HTMLImageElement;
      const cropFraction = Math.min(1, (image.height * faceAspect) / image.width);
      const focusX = course.id === 'java' ? 0.78 : 0.5;
      loadedTexture.repeat.set(cropFraction, 1);
      loadedTexture.offset.set(THREE.MathUtils.clamp(focusX - cropFraction / 2, 0, 1 - cropFraction), 0);
      loadedTexture.wrapS = THREE.ClampToEdgeWrapping;
      loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTexture.magFilter = THREE.LinearFilter;
      loadedTexture.anisotropy = Math.min(8, this.renderer?.capabilities.getMaxAnisotropy() ?? 1);
      loadedTexture.needsUpdate = true;
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    this.textures.set(key, texture);
    return texture;
  }

  private getCoverTexture(course: Course, faceAspect = 2.6 / 4.2): ThreeTypes.Texture {
    const key = faceAspect === 2.6 / 4.2 ? `cover:${course.id}` : `cover:${course.id}:${faceAspect.toFixed(3)}`;
    return this.textures.get(key) ?? this.makeCoverTexture(course, faceAspect);
  }

  private makeSpineTexture(course: Course): ThreeTypes.Texture {
    const THREE = this.three!;
    const texture = this.textureLoader!.load(`assets/course-spines/${course.id}.jpg`);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = Math.min(8, this.renderer?.capabilities.getMaxAnisotropy() ?? 1);
    this.textures.set(`spine:${course.id}`, texture);
    return texture;
  }

  private makeBookEdgeTexture(course: Course): ThreeTypes.Texture {
    const THREE = this.three!;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 1024;
    const context = canvas.getContext('2d')!;
    const cloth = context.createLinearGradient(0, 0, 256, 0);
    cloth.addColorStop(0, '#100f10');
    cloth.addColorStop(0.16, '#35332f');
    cloth.addColorStop(0.55, '#22211f');
    cloth.addColorStop(1, '#0d0d0e');
    context.fillStyle = cloth;
    context.fillRect(0, 0, 256, 1024);
    context.fillStyle = 'rgba(210,200,175,.19)';
    context.fillRect(15, 18, 2, 988);
    context.fillRect(237, 18, 2, 988);
    context.fillRect(34, 35, 188, 2);
    context.fillRect(34, 987, 188, 2);
    context.save();
    context.translate(138, 890);
    context.rotate(-Math.PI / 2);
    context.font = '38px Georgia, serif';
    context.fillStyle = 'rgba(226,215,190,.35)';
    context.fillText(course.shortTitle || course.title, 0, 0, 790);
    context.restore();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, this.renderer?.capabilities.getMaxAnisotropy() ?? 1);
    this.textures.set(`edge:${course.id}`, texture);
    return texture;
  }

  private pickIndex(event: PointerEvent): number {
    const index = this.pickHit(event)?.object.userData['courseIndex'];
    return typeof index === 'number' ? index : -1;
  }

  private pickHit(event: PointerEvent): ThreeTypes.Intersection | undefined {
    if (!this.camera || !this.renderer || !this.raycaster || !this.pointer) return undefined;
    const bounds = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    return this.raycaster.intersectObjects(this.hitMeshes, false)[0];
  }

  private resize(): void {
    if (!this.renderer || !this.camera) return;
    const canvas = this.canvasRef.nativeElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.updateTargets();
    if (!this.lastFrame) {
      for (const box of this.boxes) {
        box.group.position.copy(box.targetPosition);
        box.group.position.y += box.targetLift;
        box.group.rotation.set(box.targetRotationX, box.targetRotationY, 0);
        box.group.scale.copy(box.targetScale);
      }
    }
  }

  private disposeTextures(): void {
    this.textures.forEach((texture) => texture.dispose());
    this.textures.clear();
  }

  private startFrameLoop(): void {
    if (!this.renderer || !this.scene || !this.camera || this.isDestroyed || !this.isVisible || this.animationFrame) return;
    const render = (time: number): void => {
      this.animationFrame = 0;
      if (this.isDestroyed || !this.isVisible || !this.renderer || !this.scene || !this.camera) return;
      const THREE = this.three;
      if (!THREE) return;
      const delta = this.lastFrame ? Math.min(0.06, (time - this.lastFrame) / 1000) : 0.016;
      this.lastFrame = time;
      for (const box of this.boxes) {
        const ease = this.reducedMotion ? 1 : 1 - Math.exp(-delta * (box.index === this.hoveredIndex ? 3.2 : 8.5));
        const targetY = box.targetPosition.y + box.targetLift;
        if (box.travelPhase === 'retract') {
          box.group.position.z = THREE.MathUtils.lerp(box.group.position.z, -3.1, 1 - Math.exp(-delta * 18));
          if (box.group.position.z < -2.93) box.travelPhase = 'slide';
        } else if (box.travelPhase === 'slide') {
          box.group.position.x = THREE.MathUtils.lerp(box.group.position.x, box.targetPosition.x, 1 - Math.exp(-delta * 12));
          box.group.position.z = -3.1;
          if (Math.abs(box.group.position.x - box.targetPosition.x) < 0.06) box.travelPhase = 'arrive';
        } else {
          box.group.position.x = THREE.MathUtils.lerp(box.group.position.x, box.targetPosition.x, ease);
          box.group.position.z = THREE.MathUtils.lerp(box.group.position.z, box.targetPosition.z, ease);
        }
        if (box.travelPhase === 'idle' || box.travelPhase === 'arrive') {
          box.group.position.y = THREE.MathUtils.lerp(box.group.position.y, targetY, ease);
          box.group.rotation.x = THREE.MathUtils.lerp(box.group.rotation.x, box.targetRotationX, ease);
          box.group.rotation.y = THREE.MathUtils.lerp(box.group.rotation.y, box.targetRotationY, ease);
          box.group.scale.lerp(box.targetScale, ease);
        }
        if (box.travelPhase === 'arrive'
          && Math.abs(box.group.position.z - box.targetPosition.z) < 0.04
          && Math.abs(box.group.position.y - targetY) < 0.04
          && box.group.scale.distanceTo(box.targetScale) < 0.05
          && Math.abs(box.group.rotation.y - box.targetRotationY) < 0.03) {
          box.travelPhase = 'idle';
          box.front.material[4] = box.index === this.selectedIndex ? box.coverMaterial : box.spineMaterial;
        }
      }
      this.renderer.render(this.scene, this.camera);
      this.animationFrame = requestAnimationFrame(render);
    };
    this.animationFrame = requestAnimationFrame(render);
  }
}
