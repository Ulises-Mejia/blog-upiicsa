/**
 * Capa 3 (3.3): Escenario dual RV (Emblema 3D UPII) y RA (Escudo 3D UPIICSA) con Three.js + WebXR.
 * - Modo RV: Emblema 3D serpiente emplumada UPII (upii-emblem.glb) en entorno virtual orbital + WebXR immersive-vr.
 * - Modo RA: Escudo 3D UPIICSA (upiicsa-ar.glb) con animación procedural + WebXR immersive-ar
 *   y respaldo universal de cámara móvil (getUserMedia + lienzo WebGL transparente).
 * - Carga diferida (lazy) solo al entrar en 3.3 o activar la Capa 3; libera GPU, sesiones XR y cámara en dispose().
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
  private vrRings: THREE.Mesh[] = [];
  private vrNodesGroup: THREE.Group | null = null;
  private arHaloRing: THREE.Mesh | null = null;
  private arReticle: THREE.Group | null = null;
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

  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];

  private ro: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private reducedMotionQuery: MediaQueryList | null = null;
  private reducedMotion = false;

  private rotY = 0.22;
  private rotX = 0.08;
  private targetRotY = 0.22;
  private targetRotX = 0.08;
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

    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.05, 40);
    camera.position.set(0, 0.08, 4.15);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    const keyLight = new THREE.DirectionalLight(0xfff5dd, 1.85);
    keyLight.position.set(3.2, 4.2, 4.8);
    const rimLight = new THREE.DirectionalLight(0x6ee7b7, 1.0);
    rimLight.position.set(-3.8, 1.8, -2.6);
    const fillLight = new THREE.DirectionalLight(0xf4e8c1, 0.55);
    fillLight.position.set(-2.2, -2.4, 3.0);
    scene.add(ambientLight, keyLight, rimLight, fillLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // ------------------------------------------------------------------
    // Grupo RV: Emblema 3D UPII + anillos orbitales y 6 nodos MEDESME/AESS
    // ------------------------------------------------------------------
    const vrGroup = new THREE.Group();
    rig.add(vrGroup);

    const vrModelAnchor = new THREE.Group();
    vrGroup.add(vrModelAnchor);

    const ringConfigs = [
      { radius: 1.36, tube: 0.017, color: 0x008750, tiltX: 1.24, tiltZ: 0.22 },
      { radius: 1.62, tube: 0.015, color: 0xd4af37, tiltX: -0.96, tiltZ: 0.48 },
    ];
    const vrRings: THREE.Mesh[] = [];
    for (const cfg of ringConfigs) {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 72);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.28,
        metalness: 0.62,
        emissive: cfg.color,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.86,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      vrGroup.add(rMesh);
      vrRings.push(rMesh);
      this.geometries.push(rGeo);
      this.materials.push(rMat);
    }

    const vrNodesGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.068, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf4e8c1,
      roughness: 0.2,
      metalness: 0.45,
      emissive: 0xd4af37,
      emissiveIntensity: 0.4,
    });
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(
        Math.cos(angle) * 1.56,
        Math.sin(angle * 2) * 0.28,
        Math.sin(angle) * 1.56,
      );
      vrNodesGroup.add(node);
    }
    vrGroup.add(vrNodesGroup);

    const pedestalGeo = new THREE.RingGeometry(0.68, 1.04, 48);
    const pedestalMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.rotation.x = -Math.PI / 2;
    pedestal.position.y = -1.12;
    vrGroup.add(pedestal);
    this.geometries.push(nodeGeo, pedestalGeo);
    this.materials.push(nodeMat, pedestalMat);

    // ------------------------------------------------------------------
    // Grupo RA: Escudo 3D UPIICSA + halo sutil y retícula de anclaje espacial
    // ------------------------------------------------------------------
    const arGroup = new THREE.Group();
    arGroup.visible = false;
    rig.add(arGroup);

    const arModelAnchor = new THREE.Group();
    arGroup.add(arModelAnchor);

    const arHaloGeo = new THREE.TorusGeometry(1.28, 0.013, 12, 72);
    const arHaloMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.25,
      metalness: 0.7,
      emissive: 0xd4af37,
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.65,
    });
    const arHaloRing = new THREE.Mesh(arHaloGeo, arHaloMat);
    arHaloRing.position.z = -0.22;
    arGroup.add(arHaloRing);

    const arReticle = new THREE.Group();
    const retOuterGeo = new THREE.RingGeometry(0.92, 0.96, 48);
    const retInnerGeo = new THREE.RingGeometry(0.42, 0.45, 36);
    const retMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });
    const retOuter = new THREE.Mesh(retOuterGeo, retMat);
    const retInner = new THREE.Mesh(retInnerGeo, retMat);
    retOuter.rotation.x = -Math.PI / 2;
    retInner.rotation.x = -Math.PI / 2;
    arReticle.position.y = -1.16;
    arReticle.add(retOuter, retInner);
    arGroup.add(arReticle);
    this.geometries.push(arHaloGeo, retOuterGeo, retInnerGeo);
    this.materials.push(arHaloMat, retMat);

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
    this.vrRings = vrRings;
    this.vrNodesGroup = vrNodesGroup;
    this.arHaloRing = arHaloRing;
    this.arReticle = arReticle;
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

    // Al cambiar de modo, finalizar sesión XR o cámara activa para transición limpia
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
      const targetSize = mode === 'vr' ? 2.05 : 2.15;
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
    if (this.ambientLight) this.ambientLight.intensity = isDark ? 0.86 : 0.96;
    if (this.keyLight) this.keyLight.intensity = isDark ? 1.9 : 1.75;
  }

  private bindInteractions(): void {
    const onPointerDown = (e: PointerEvent) => {
      // No interceptar clics sobre los botones del HUD dentro del contenedor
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
    // En encuadres cuadrados o móviles, elevar ligeramente el encuadre para despejar el HUD inferior
    this.camera.position.set(0, aspect < 1.05 ? -0.18 : -0.06, aspect < 1.05 ? 4.65 : 4.25);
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
          // Modo RV: órbita continua suave del Emblema UPII
          this.targetRotY += dt * (0.34 + audioEnergy * 0.45);
          this.targetRotX += (0.08 - this.targetRotX) * Math.min(1, dt * 1.4);
        } else {
          // Modo RA: balanceo escultural frontal para lucir el relieve del escudo UPIICSA sin perder lectura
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

    const pulse = this.reducedMotion ? 1 : 1 + audioEnergy * 0.09;
    const bob = this.reducedMotion ? 0 : Math.sin(this.elapsed * 1.35) * 0.065;

    if (this.activeMode === 'vr' && this.vrModelAnchor) {
      this.vrModelAnchor.rotation.y = this.rotY;
      this.vrModelAnchor.rotation.x = this.rotX;
      this.vrModelAnchor.position.y = bob;
      this.vrModelAnchor.scale.setScalar(this.userScale * pulse);

      if (!this.reducedMotion) {
        if (this.vrRings[0]) this.vrRings[0].rotation.z += dt * (0.28 + audioEnergy * 0.55);
        if (this.vrRings[1]) this.vrRings[1].rotation.y -= dt * (0.34 + audioEnergy * 0.65);
        if (this.vrNodesGroup) this.vrNodesGroup.rotation.y -= dt * 0.32;
      }
    } else if (this.activeMode === 'ar' && this.arModelAnchor) {
      this.arModelAnchor.rotation.y = this.rotY;
      this.arModelAnchor.rotation.x = this.rotX;
      this.arModelAnchor.position.y = bob * 1.15;
      this.arModelAnchor.scale.setScalar(this.userScale * pulse);

      if (this.arHaloRing && !this.reducedMotion) {
        this.arHaloRing.rotation.z -= dt * (0.24 + audioEnergy * 0.5);
        this.arHaloRing.scale.setScalar(1 + Math.sin(this.elapsed * 1.8) * 0.03 + audioEnergy * 0.08);
      }
      if (this.arReticle) {
        this.arReticle.visible = !this.activeXRSession;
        if (!this.reducedMotion) this.arReticle.rotation.y += dt * 0.25;
      }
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

    // Modo RV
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
      // Si WebXR AR falla en algún móvil, ofrecer cámara RA directamente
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
    this.targetRotX = this.activeMode === 'vr' ? 0.08 : 0.04;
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

    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
    this.geometries = [];
    this.materials = [];
    this.vrRings = [];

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
    this.vrNodesGroup = null;
    this.arHaloRing = null;
    this.arReticle = null;
  }
}
