/**
 * Capa 3 (3.3): Escenario dual RV (Emblema 3D UPII) y RA (Escudo 3D UPIICSA) con Three.js + WebXR.
 * - Modo RV: Emblema 3D serpiente emplumada UPII (upii-emblem.glb) limpio, sin aros ni líneas alrededor,
 *   con iluminación de estudio PBR, pulso suave al ritmo lo-fi y soporte WebXR immersive-vr.
 * - Modo RA: Escudo 3D UPIICSA (upiicsa-ar.glb) limpio con animación procedural + WebXR immersive-ar
 *   y respaldo universal de cámara móvil (getUserMedia + lienzo WebGL transparente).
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type ExperienceMode = 'vr' | 'ar';

export interface XRActionDescriptor {
  label: string;
  disabled: boolean;
  active: boolean;
}

export interface XRStageCallbacks {
  vrModelUrl: string;
  arModelUrl: string;
  videoEl?: HTMLVideoElement | null;
  getAudioEnergy?: () => number;
  onStatusChange?: (status: string) => void;
  onModeChange?: (mode: ExperienceMode) => void;
  onActionState?: (action: XRActionDescriptor) => void;
  onCameraState?: (active: boolean) => void;
}

export class Unit3XRStage {
  private container: HTMLElement;
  private canvas: HTMLCanvasElement;
  private videoEl: HTMLVideoElement | null;
  private callbacks: XRStageCallbacks;

  private renderer: THREE.WebGLRenderer | null = null;
  private pmrem: THREE.PMREMGenerator | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;

  private rig: THREE.Group | null = null;
  private vrGroup: THREE.Group | null = null;
  private arGroup: THREE.Group | null = null;
  private vrModelAnchor: THREE.Group | null = null;
  private arModelAnchor: THREE.Group | null = null;
  private ambientLight: THREE.AmbientLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;

  private vrModelLoaded = false;
  private arModelLoaded = false;
  private vrLoading = false;
  private arLoading = false;
  private activeMode: ExperienceMode = 'vr';

  private supportsVR = false;
  private supportsAR = false;
  private supportsCamera = false;
  private activeXRSession: XRSession | null = null;
  private activeStream: MediaStream | null = null;
  private cameraActive = false;

  private ro: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private reducedMotionQuery: MediaQueryList | null = null;
  private reducedMotion = false;

  private rotY = 0.22;
  private rotX = 0.06;
  private targetRotY = 0.22;
  private targetRotX = 0.06;
  private userScale = 1;
  private targetScale = 1;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private lastInputTs = 0;
  private activePointers = new Map<number, { x: number; y: number }>();
  private pinchStartDist = 0;
  private pinchStartScale = 1;

  private elapsed = 0;
  private lastTime = 0;
  private paused = false;
  private disposed = false;

  private cleanupListeners: Array<() => void> = [];

  constructor(container: HTMLElement, canvas: HTMLCanvasElement, callbacks: XRStageCallbacks) {
    this.container = container;
    this.canvas = canvas;
    this.videoEl = callbacks.videoEl ?? null;
    this.callbacks = callbacks;
  }

  public init(): boolean {
    if (this.disposed) return false;
    if (this.renderer) return true;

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
      this.callbacks.onStatusChange?.('WebGL no disponible en este navegador.');
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.xr.enabled = true;
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();

    const scene = new THREE.Scene();
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.05, 40);
    camera.position.set(0, -0.06, 4.15);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.88);
    const keyLight = new THREE.DirectionalLight(0xfff5dd, 1.9);
    keyLight.position.set(3.2, 4.2, 4.8);
    const rimLight = new THREE.DirectionalLight(0x6ee7b7, 1.0);
    rimLight.position.set(-3.8, 1.8, -2.6);
    const fillLight = new THREE.DirectionalLight(0xf4e8c1, 0.58);
    fillLight.position.set(-2.2, -2.4, 3.0);
    scene.add(ambientLight, keyLight, rimLight, fillLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Grupo RV: únicamente el Emblema 3D UPII limpio (sin aros ni líneas)
    const vrGroup = new THREE.Group();
    rig.add(vrGroup);
    const vrModelAnchor = new THREE.Group();
    vrGroup.add(vrModelAnchor);

    // Grupo RA: únicamente el Escudo 3D UPIICSA limpio (sin aros ni retículas)
    const arGroup = new THREE.Group();
    arGroup.visible = false;
    rig.add(arGroup);
    const arModelAnchor = new THREE.Group();
    arGroup.add(arModelAnchor);

    this.renderer = renderer;
    this.pmrem = pmrem;
    this.envRT = envRT;
    this.scene = scene;
    this.camera = camera;
    this.rig = rig;
    this.vrGroup = vrGroup;
    this.arGroup = arGroup;
    this.vrModelAnchor = vrModelAnchor;
    this.arModelAnchor = arModelAnchor;
    this.ambientLight = ambientLight;
    this.keyLight = keyLight;

    this.supportsCamera = Boolean(navigator.mediaDevices?.getUserMedia);

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    const onMotionChange = (ev: MediaQueryListEvent) => {
      this.reducedMotion = ev.matches;
    };
    this.reducedMotionQuery.addEventListener('change', onMotionChange);
    this.cleanupListeners.push(() =>
      this.reducedMotionQuery?.removeEventListener('change', onMotionChange),
    );

    this.syncTheme();
    this.themeObserver = new MutationObserver(() => this.syncTheme());
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    this.bindInteractions();
    this.resize();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.container);

    const onVisibility = () => {
      this.paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);
    this.cleanupListeners.push(() =>
      document.removeEventListener('visibilitychange', onVisibility),
    );

    this.lastTime = performance.now();
    this.lastInputTs = performance.now() - 2500;
    this.renderer.setAnimationLoop((now) => this.tick(now));

    void this.detectCapabilities();
    void this.ensureModelLoaded('vr');
    this.callbacks.onModeChange?.('vr');
    this.emitActionState();
    return true;
  }

  public getMode(): ExperienceMode {
    return this.activeMode;
  }

  public async setMode(mode: ExperienceMode): Promise<void> {
    if (this.disposed || mode === this.activeMode) return;

    if (this.activeXRSession) {
      await this.activeXRSession.end().catch(() => {});
    }
    if (mode === 'vr' && this.cameraActive) {
      this.stopCameraOverlay();
    }

    this.activeMode = mode;
    if (this.vrGroup) this.vrGroup.visible = mode === 'vr';
    if (this.arGroup) this.arGroup.visible = mode === 'ar';

    this.resetView();
    this.callbacks.onModeChange?.(mode);
    this.emitActionState();
    await this.ensureModelLoaded(mode);
  }

  private async ensureModelLoaded(mode: ExperienceMode): Promise<void> {
    if (this.disposed) return;
    if (mode === 'vr' && (this.vrModelLoaded || this.vrLoading)) {
      if (this.vrModelLoaded) {
        this.callbacks.onStatusChange?.('Modo RV · Emblema 3D UPII activo (arrastra para orbitar).');
      }
      return;
    }
    if (mode === 'ar' && (this.arModelLoaded || this.arLoading)) {
      if (this.arModelLoaded) {
        this.callbacks.onStatusChange?.(
          this.cameraActive
            ? 'Cámara RA activa · Escudo 3D UPIICSA proyectado en vivo.'
            : 'Modo RA · Escudo 3D UPIICSA listo para cámara móvil o WebXR.',
        );
      }
      return;
    }

    const url = mode === 'vr' ? this.callbacks.vrModelUrl : this.callbacks.arModelUrl;
    const anchor = mode === 'vr' ? this.vrModelAnchor : this.arModelAnchor;
    if (!url || !anchor) return;

    if (mode === 'vr') this.vrLoading = true;
    else this.arLoading = true;

    this.callbacks.onStatusChange?.(
      mode === 'vr' ? 'Cargando Emblema 3D UPII…' : 'Cargando Escudo 3D UPIICSA para RA…',
    );

    try {
      if (MeshoptDecoder && 'ready' in MeshoptDecoder && MeshoptDecoder.ready) {
        await MeshoptDecoder.ready;
      }
      if (this.disposed) return;

      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.loadAsync(url);
      if (this.disposed) return;

      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const targetSize = mode === 'vr' ? 2.2 : 2.22;
      const scale = targetSize / maxDim;

      model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
      model.scale.setScalar(scale);
      anchor.add(model);

      if (mode === 'vr') {
        this.vrModelLoaded = true;
      } else {
        this.arModelLoaded = true;
      }

      if (this.renderer && this.scene && this.camera) {
        this.renderer.compile(this.scene, this.camera);
      }

      if (this.activeMode === mode) {
        this.callbacks.onStatusChange?.(
          mode === 'vr'
            ? 'Modo RV · Emblema 3D UPII activo (arrastra o usa flechas).'
            : 'Modo RA · Escudo 3D UPIICSA animado y listo para cámara móvil.',
        );
      }
    } catch {
      if (!this.disposed && this.activeMode === mode) {
        this.callbacks.onStatusChange?.(
          mode === 'vr'
            ? 'No se pudo cargar el Emblema 3D UPII.'
            : 'No se pudo cargar el Escudo 3D UPIICSA.',
        );
      }
    } finally {
      if (mode === 'vr') this.vrLoading = false;
      else this.arLoading = false;
    }
  }

  private syncTheme(): void {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (this.ambientLight) this.ambientLight.intensity = isDark ? 0.88 : 0.98;
    if (this.keyLight) this.keyLight.intensity = isDark ? 1.92 : 1.78;
  }

  private bindInteractions(): void {
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('button')) return;

      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.activePointers.size === 2) {
        const pts = Array.from(this.activePointers.values());
        this.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        this.pinchStartScale = this.targetScale;
        this.dragging = false;
      } else {
        this.dragging = true;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.container.classList.add('is-dragging');
      }
      this.lastInputTs = performance.now();
      try {
        this.container.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!this.activePointers.has(e.pointerId)) return;
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.activePointers.size === 2 && this.pinchStartDist > 0) {
        const pts = Array.from(this.activePointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const factor = dist / this.pinchStartDist;
        this.targetScale = Math.max(0.62, Math.min(1.55, this.pinchStartScale * factor));
        this.lastInputTs = performance.now();
        return;
      }

      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.targetRotY += dx * 0.0095;
      this.targetRotX = Math.max(-1.05, Math.min(1.05, this.targetRotX + dy * 0.0075));
      this.lastInputTs = performance.now();
    };

    const stopPointer = (e: PointerEvent) => {
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size < 2) {
        this.pinchStartDist = 0;
      }
      if (this.activePointers.size === 0) {
        this.dragging = false;
        this.container.classList.remove('is-dragging');
        this.lastInputTs = performance.now();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (this.activeMode !== 'ar') return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.07 : 0.07;
      this.targetScale = Math.max(0.65, Math.min(1.5, this.targetScale + delta));
      this.lastInputTs = performance.now();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') this.targetRotY -= 0.24;
      else if (e.key === 'ArrowRight') this.targetRotY += 0.24;
      else if (e.key === 'ArrowUp') this.targetRotX = Math.max(-1.05, this.targetRotX - 0.16);
      else if (e.key === 'ArrowDown') this.targetRotX = Math.min(1.05, this.targetRotX + 0.16);
      else if (e.key === '+' || e.key === '=') this.targetScale = Math.min(1.5, this.targetScale + 0.1);
      else if (e.key === '-') this.targetScale = Math.max(0.65, this.targetScale - 0.1);
      else if (e.key === 'r' || e.key === 'R') this.resetView();
      else return;
      this.lastInputTs = performance.now();
      e.preventDefault();
    };

    this.container.addEventListener('pointerdown', onPointerDown);
    this.container.addEventListener('pointermove', onPointerMove);
    this.container.addEventListener('pointerup', stopPointer);
    this.container.addEventListener('pointercancel', stopPointer);
    this.container.addEventListener('wheel', onWheel, { passive: false });
    this.container.addEventListener('keydown', onKeyDown);

    this.cleanupListeners.push(() => {
      this.container.removeEventListener('pointerdown', onPointerDown);
      this.container.removeEventListener('pointermove', onPointerMove);
      this.container.removeEventListener('pointerup', stopPointer);
      this.container.removeEventListener('pointercancel', stopPointer);
      this.container.removeEventListener('wheel', onWheel);
      this.container.removeEventListener('keydown', onKeyDown);
    });
  }

  private resize(): void {
    if (!this.renderer || !this.camera || this.renderer.xr.isPresenting) return;
    const w = this.container.clientWidth || 560;
    const h = this.container.clientHeight || 340;
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.position.set(0, aspect < 1.05 ? -0.18 : -0.06, aspect < 1.05 ? 4.6 : 4.2);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  private tick(now: number): void {
    if (this.disposed || this.paused || !this.renderer || !this.scene || !this.camera || !this.rig) {
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    const audioEnergy = this.callbacks.getAudioEnergy?.() ?? 0;

    if (!this.reducedMotion) {
      this.elapsed += dt;
      if (!this.dragging && now - this.lastInputTs > 1500) {
        if (this.activeMode === 'vr') {
          this.targetRotY += dt * (0.34 + audioEnergy * 0.42);
          this.targetRotX += (0.06 - this.targetRotX) * Math.min(1, dt * 1.4);
        } else {
          const swayY = Math.sin(this.elapsed * 0.85) * 0.44;
          const swayX = Math.sin(this.elapsed * 0.52) * 0.08;
          this.targetRotY += (swayY - this.targetRotY) * Math.min(1, dt * 1.8);
          this.targetRotX += (swayX - this.targetRotX) * Math.min(1, dt * 1.8);
        }
      }
    }

    const ease = this.reducedMotion ? 1 : 0.14;
    this.rotY += (this.targetRotY - this.rotY) * ease;
    this.rotX += (this.targetRotX - this.rotX) * ease;
    this.userScale += (this.targetScale - this.userScale) * ease;

    const pulse = this.reducedMotion ? 1 : 1 + audioEnergy * 0.075;
    const bob = this.reducedMotion ? 0 : Math.sin(this.elapsed * 1.35) * 0.065;

    if (this.activeMode === 'vr' && this.vrModelAnchor) {
      this.vrModelAnchor.rotation.y = this.rotY;
      this.vrModelAnchor.rotation.x = this.rotX;
      this.vrModelAnchor.position.y = bob;
      this.vrModelAnchor.scale.setScalar(this.userScale * pulse);
    } else if (this.activeMode === 'ar' && this.arModelAnchor) {
      this.arModelAnchor.rotation.y = this.rotY;
      this.arModelAnchor.rotation.x = this.rotX;
      this.arModelAnchor.position.y = bob * 1.12;
      this.arModelAnchor.scale.setScalar(this.userScale * pulse);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private async detectCapabilities(): Promise<void> {
    if ('xr' in navigator && navigator.xr) {
      try {
        this.supportsAR = await navigator.xr.isSessionSupported('immersive-ar');
      } catch {}
      try {
        this.supportsVR = await navigator.xr.isSessionSupported('immersive-vr');
      } catch {}
    }
    this.emitActionState();
  }

  private emitActionState(): void {
    if (this.activeXRSession) {
      this.callbacks.onActionState?.({
        label: this.activeMode === 'ar' ? 'Salir de RA' : 'Salir de RV',
        disabled: false,
        active: true,
      });
      return;
    }

    if (this.activeMode === 'ar') {
      if (this.cameraActive) {
        this.callbacks.onActionState?.({
          label: 'Detener cámara RA',
          disabled: false,
          active: true,
        });
      } else if (this.supportsAR) {
        this.callbacks.onActionState?.({
          label: 'Lanzar RA (WebXR)',
          disabled: false,
          active: false,
        });
      } else if (this.supportsCamera) {
        this.callbacks.onActionState?.({
          label: 'Activar cámara RA',
          disabled: false,
          active: false,
        });
      } else {
        this.callbacks.onActionState?.({
          label: 'Vista RA 3D activa',
          disabled: true,
          active: false,
        });
      }
      return;
    }

    if (this.supportsVR) {
      this.callbacks.onActionState?.({
        label: 'Lanzar en RV',
        disabled: false,
        active: false,
      });
    } else {
      this.callbacks.onActionState?.({
        label: 'Modo RV 3D activo',
        disabled: true,
        active: false,
      });
    }
  }

  public async triggerPrimaryAction(): Promise<void> {
    if (this.activeXRSession) {
      await this.activeXRSession.end().catch(() => {});
      return;
    }

    if (this.activeMode === 'ar') {
      if (this.cameraActive) {
        this.stopCameraOverlay();
        return;
      }
      if (this.supportsAR) {
        await this.launchWebXR('immersive-ar');
      } else if (this.supportsCamera) {
        await this.startCameraOverlay();
      }
      return;
    }

    if (this.supportsVR) {
      await this.launchWebXR('immersive-vr');
    }
  }

  private async launchWebXR(sessionMode: 'immersive-ar' | 'immersive-vr'): Promise<void> {
    if (!this.renderer || !this.rig || !navigator.xr) return;

    try {
      const sessionInit: XRSessionInit =
        sessionMode === 'immersive-ar'
          ? { optionalFeatures: ['local-floor', 'bounded-floor'] }
          : { optionalFeatures: ['local-floor'] };
      const session = await navigator.xr.requestSession(sessionMode, sessionInit);
      this.activeXRSession = session;

      this.rig.position.set(0, 0, -1.4);
      this.rig.scale.setScalar(0.32);

      session.addEventListener('end', () => {
        this.activeXRSession = null;
        if (this.rig) {
          this.rig.position.set(0, 0, 0);
          this.rig.scale.setScalar(1);
        }
        this.emitActionState();
        this.callbacks.onStatusChange?.(
          this.activeMode === 'ar'
            ? 'Sesión RA finalizada · Vista interactiva restaurada.'
            : 'Sesión RV finalizada · Vista interactiva restaurada.',
        );
        this.resize();
      });

      this.renderer.xr.setReferenceSpaceType('local');
      await this.renderer.xr.setSession(session);
      this.emitActionState();
      this.callbacks.onStatusChange?.(
        sessionMode === 'immersive-ar'
          ? 'Sesión WebXR RA activa · Escudo UPIICSA en tu espacio.'
          : 'Sesión WebXR RV activa · Emblema UPII inmersivo.',
      );
    } catch {
      if (sessionMode === 'immersive-ar' && this.supportsCamera) {
        await this.startCameraOverlay();
      } else {
        this.callbacks.onStatusChange?.(
          'No se pudo iniciar WebXR en este dispositivo. Continúa explorando el visor 3D.',
        );
      }
    }
  }

  private async startCameraOverlay(): Promise<void> {
    if (!this.videoEl || !navigator.mediaDevices?.getUserMedia) return;
    this.callbacks.onStatusChange?.('Solicitando acceso a cámara trasera para RA…');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      if (this.disposed) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      this.activeStream = stream;
      this.videoEl.srcObject = stream;
      this.videoEl.hidden = false;
      await this.videoEl.play().catch(() => {});
      this.cameraActive = true;
      this.callbacks.onCameraState?.(true);
      this.emitActionState();
      this.callbacks.onStatusChange?.(
        'Cámara RA activa · Arrastra para rotar o pellizca para escalar el escudo UPIICSA.',
      );
    } catch {
      this.callbacks.onStatusChange?.(
        'Permiso de cámara no disponible · Escudo 3D UPIICSA activo en vista previa.',
      );
    }
  }

  private stopCameraOverlay(): void {
    if (this.activeStream) {
      this.activeStream.getTracks().forEach((t) => t.stop());
      this.activeStream = null;
    }
    if (this.videoEl) {
      this.videoEl.pause();
      this.videoEl.srcObject = null;
      this.videoEl.hidden = true;
    }
    this.cameraActive = false;
    this.callbacks.onCameraState?.(false);
    this.emitActionState();
    if (this.activeMode === 'ar') {
      this.callbacks.onStatusChange?.('Cámara RA detenida · Escudo 3D UPIICSA en vista previa.');
    }
  }

  public resetView(): void {
    this.targetRotY = this.activeMode === 'vr' ? 0.22 : 0;
    this.targetRotX = this.activeMode === 'vr' ? 0.06 : 0.04;
    this.targetScale = 1;
    this.lastInputTs = performance.now() - 1200;
  }

  public dispose(): void {
    this.disposed = true;

    if (this.activeXRSession) {
      this.activeXRSession.end().catch(() => {});
      this.activeXRSession = null;
    }
    this.stopCameraOverlay();

    this.ro?.disconnect();
    this.ro = null;
    this.themeObserver?.disconnect();
    this.themeObserver = null;

    for (const fn of this.cleanupListeners) fn();
    this.cleanupListeners = [];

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
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.renderer.dispose();
      this.renderer = null;
    }

    this.envRT = null;
    this.pmrem = null;
    this.scene = null;
    this.camera = null;
    this.rig = null;
    this.vrGroup = null;
    this.arGroup = null;
    this.vrModelAnchor = null;
    this.arModelAnchor = null;
  }
}
