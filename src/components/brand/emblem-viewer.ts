/**
 * Visor 3D ligero para el emblema oficial de UPII (upii-emblem.glb con Meshopt).
 * - Espera MeshoptDecoder.ready antes de decodificar la malla.
 * - Usa preserveDrawingBuffer: true para que el lienzo nunca se borre a transparente
 *   al pausar el bucle o bajo prefers-reduced-motion.
 * - Evita IntersectionObserver dentro de <dialog> top-layer y revela el canvas solo
 *   tras confirmar dimensiones reales y 2 frames renderizados.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface EmblemViewerOptions {
  modelUrl: string;
  inDialog?: boolean;
  onReady?: () => void;
  onError?: () => void;
}

const AXIS_Y = new THREE.Vector3(0, 1, 0);
const AXIS_X = new THREE.Vector3(1, 0, 0);
const Q_DELTA_Y = new THREE.Quaternion();
const Q_DELTA_X = new THREE.Quaternion();
const Q_UPRIGHT = new THREE.Quaternion();

export class UpiiEmblemViewer {
  private stage: HTMLElement;
  private canvas: HTMLCanvasElement;
  private opts: EmblemViewerOptions;

  private renderer: THREE.WebGLRenderer | null = null;
  private pmrem: THREE.PMREMGenerator | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private pivot: THREE.Group | null = null;
  private spin: THREE.Group | null = null;

  private ro: ResizeObserver | null = null;
  private io: IntersectionObserver | null = null;
  private rafId = 0;
  private visible = true;
  private disposed = false;
  private reducedMotion = false;
  private modelLoaded = false;
  private readySent = false;
  private initialFramesDone = false;

  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private lastMoveTs = 0;
  private velY = 0;
  private velX = 0;
  private lastInputTs = 0;
  private idleTime = 0;
  private introProgress = 0;
  private lastFrameTs = 0;

  private cleanups: Array<() => void> = [];

  constructor(stage: HTMLElement, canvas: HTMLCanvasElement, opts: EmblemViewerOptions) {
    this.stage = stage;
    this.canvas = canvas;
    this.opts = opts;
  }

  public async init(): Promise<void> {
    if (this.disposed) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'low-power',
      });
    } catch {
      this.opts.onError?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();

    const scene = new THREE.Scene();
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 25);
    camera.position.set(0, 0, 4.35);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const key = new THREE.DirectionalLight(0xfff5dd, 1.85);
    key.position.set(2.8, 3.8, 4.8);
    const rim = new THREE.DirectionalLight(0x98ffd4, 0.95);
    rim.position.set(-3.8, 1.8, -2.6);
    const fill = new THREE.DirectionalLight(0xf4e8c1, 0.52);
    fill.position.set(-2.4, -2.2, 3.0);
    scene.add(ambient, key, rim, fill);

    const pivot = new THREE.Group();
    const spin = new THREE.Group();
    const holder = new THREE.Group();
    pivot.add(spin);
    spin.add(holder);
    scene.add(pivot);

    this.renderer = renderer;
    this.pmrem = pmrem;
    this.envRT = envRT;
    this.scene = scene;
    this.camera = camera;
    this.pivot = pivot;
    this.spin = spin;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = motionMq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      this.reducedMotion = e.matches;
      this.renderOnce();
    };
    motionMq.addEventListener('change', onMotionChange);
    this.cleanups.push(() => motionMq.removeEventListener('change', onMotionChange));

    const onContextLost = (e: Event) => {
      e.preventDefault();
      this.opts.onError?.();
      this.dispose();
    };
    this.canvas.addEventListener('webglcontextlost', onContextLost);
    this.cleanups.push(() => this.canvas.removeEventListener('webglcontextlost', onContextLost));

    // Asegurar que el decodificador WASM Meshopt esté listo antes de cargar el GLB
    try {
      if (MeshoptDecoder && 'ready' in MeshoptDecoder && MeshoptDecoder.ready) {
        await MeshoptDecoder.ready;
      }
    } catch {
      if (!this.disposed) this.opts.onError?.();
      return;
    }

    if (this.disposed) return;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      this.opts.modelUrl,
      (gltf) => {
        if (this.disposed) return;

        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.96 / maxDim;

        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        model.scale.setScalar(scale);
        holder.add(model);
        spin.quaternion.setFromAxisAngle(AXIS_Y, 0.16);

        this.resize();
        this.bindEvents();
        this.introProgress = this.reducedMotion ? 1 : 0;
        this.lastFrameTs = performance.now();
        this.lastInputTs = performance.now() - 2000;
        this.modelLoaded = true;

        renderer.compile(scene, camera);
        this.renderOnce();

        // Revelar el canvas únicamente después de 2 frames pintados con caja visible real
        window.requestAnimationFrame(() => {
          if (this.disposed) return;
          this.resize();
          window.requestAnimationFrame(() => {
            if (this.disposed) return;
            this.initialFramesDone = true;
            this.tryMarkReady();
          });
        });
      },
      undefined,
      () => {
        if (!this.disposed) this.opts.onError?.();
      },
    );
  }

  private bindEvents(): void {
    const onPointerDown = (e: PointerEvent) => {
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.lastMoveTs = performance.now();
      this.velX = 0;
      this.velY = 0;
      this.lastInputTs = performance.now();
      this.stage.classList.add('is-dragging');
      try {
        this.stage.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!this.dragging || !this.spin) return;
      const now = performance.now();
      const dt = Math.max(0.004, (now - this.lastMoveTs) / 1000);
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.lastMoveTs = now;
      this.lastInputTs = now;

      const rotY = dx * 0.0075;
      const rotX = dy * 0.0048;
      this.applyScreenRotation(rotY, rotX);
      this.velY = Math.max(-10, Math.min(10, rotY / dt));
      this.velX = Math.max(-6, Math.min(6, rotX / dt));
      if (this.reducedMotion) this.renderOnce();
    };

    const stopDrag = () => {
      if (!this.dragging) return;
      this.dragging = false;
      this.stage.classList.remove('is-dragging');
      if (performance.now() - this.lastMoveTs > 90) {
        this.velX = 0;
        this.velY = 0;
      }
      this.lastInputTs = performance.now();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!this.spin) return;
      let handled = true;
      if (e.key === 'ArrowLeft') this.applyScreenRotation(-0.22, 0);
      else if (e.key === 'ArrowRight') this.applyScreenRotation(0.22, 0);
      else if (e.key === 'ArrowUp') this.applyScreenRotation(0, -0.16);
      else if (e.key === 'ArrowDown') this.applyScreenRotation(0, 0.16);
      else if (e.key === 'r' || e.key === 'R') {
        this.spin.quaternion.setFromAxisAngle(AXIS_Y, 0.16);
        this.velX = 0;
        this.velY = 0;
      } else {
        handled = false;
      }
      if (!handled) return;
      e.preventDefault();
      this.lastInputTs = performance.now();
      this.renderOnce();
    };

    const onVisibility = () => {
      if (document.hidden) {
        this.stopLoop();
      } else if (this.visible && !this.reducedMotion) {
        this.lastFrameTs = performance.now();
        this.startLoop();
      }
    };

    this.stage.addEventListener('pointerdown', onPointerDown);
    this.stage.addEventListener('pointermove', onPointerMove);
    this.stage.addEventListener('pointerup', stopDrag);
    this.stage.addEventListener('pointercancel', stopDrag);
    this.stage.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);

    this.cleanups.push(() => {
      this.stage.removeEventListener('pointerdown', onPointerDown);
      this.stage.removeEventListener('pointermove', onPointerMove);
      this.stage.removeEventListener('pointerup', stopDrag);
      this.stage.removeEventListener('pointercancel', stopDrag);
      this.stage.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
    });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.stage);

    // Dentro de un <dialog> top-layer no dependemos de IntersectionObserver (evita falsos negativos)
    if (!this.opts.inDialog && 'IntersectionObserver' in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          this.visible = entries.some((e) => e.isIntersecting);
          if (this.visible && !document.hidden && !this.reducedMotion) {
            this.lastFrameTs = performance.now();
            this.startLoop();
          } else {
            this.stopLoop();
          }
        },
        { threshold: 0.05 },
      );
      this.io.observe(this.stage);
    }
  }

  private applyScreenRotation(rotY: number, rotX: number): void {
    if (!this.spin) return;
    Q_DELTA_Y.setFromAxisAngle(AXIS_Y, rotY);
    Q_DELTA_X.setFromAxisAngle(AXIS_X, rotX);
    this.spin.quaternion.premultiply(Q_DELTA_Y).premultiply(Q_DELTA_X).normalize();
  }

  private tryMarkReady(): void {
    if (this.disposed || this.readySent || !this.modelLoaded) return;
    if (this.stage.clientWidth <= 0 || this.stage.clientHeight <= 0) return;
    this.readySent = true;
    this.renderOnce();
    this.opts.onReady?.();
    if (!this.reducedMotion && this.visible && !document.hidden) {
      this.startLoop();
    }
  }

  private resize(): void {
    if (!this.renderer || !this.camera) return;
    const w = this.stage.clientWidth;
    const h = this.stage.clientHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderOnce();
    if (this.initialFramesDone) this.tryMarkReady();
  }

  private renderOnce(): void {
    if (this.disposed || !this.renderer || !this.scene || !this.camera) return;
    this.renderer.render(this.scene, this.camera);
  }

  private startLoop(): void {
    if (this.rafId || this.disposed) return;
    const tick = (now: number) => {
      this.rafId = 0;
      if (this.disposed || !this.visible || document.hidden || this.reducedMotion) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTs) / 1000));
      this.lastFrameTs = now;

      if (this.pivot && this.spin) {
        if (this.introProgress < 1) {
          this.introProgress = Math.min(1, this.introProgress + dt / 1.15);
          const eased = 1 - Math.pow(2, -10 * this.introProgress);
          this.pivot.scale.setScalar(0.92 + 0.08 * eased);
          this.pivot.rotation.y = -0.55 * (1 - eased);
        }

        if (!this.dragging && (Math.abs(this.velY) > 0.01 || Math.abs(this.velX) > 0.01)) {
          this.applyScreenRotation(this.velY * dt, this.velX * dt);
          const decay = Math.exp(-3.6 * dt);
          this.velY *= decay;
          this.velX *= decay;
        }

        if (!this.dragging && now - this.lastInputTs > 1600) {
          this.idleTime += dt;
          const swayYaw = Math.sin(this.idleTime * 0.62) * 0.24;
          const swayPitch = Math.sin(this.idleTime * 0.41) * 0.055;
          const lift = Math.sin(this.idleTime * 0.85) * 0.025;
          this.pivot.rotation.y += (swayYaw - this.pivot.rotation.y) * Math.min(1, dt * 2.4);
          this.pivot.rotation.x += (swayPitch - this.pivot.rotation.x) * Math.min(1, dt * 2.4);
          this.pivot.position.y += (lift - this.pivot.position.y) * Math.min(1, dt * 2.4);

          Q_UPRIGHT.setFromAxisAngle(AXIS_Y, 0.16);
          this.spin.quaternion.slerp(Q_UPRIGHT, Math.min(1, dt * 0.55));
        }
      }

      this.renderOnce();
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stopLoop();
    this.ro?.disconnect();
    this.ro = null;
    this.io?.disconnect();
    this.io = null;

    for (const fn of this.cleanups) fn();
    this.cleanups = [];

    if (this.scene) {
      this.scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const mat of mats) {
            if (!mat) continue;
            const m = mat as THREE.MeshStandardMaterial;
            m.map?.dispose();
            m.normalMap?.dispose();
            m.roughnessMap?.dispose();
            m.metalnessMap?.dispose();
            mat.dispose();
          }
        }
      });
    }

    this.envRT?.dispose();
    this.pmrem?.dispose();
    this.renderer?.dispose();
    this.envRT = null;
    this.pmrem = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.pivot = null;
    this.spin = null;
  }
}
