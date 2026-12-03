/**
 * Capa 3 (3.3): Escena interactiva 3D (Three.js) y soporte WebXR (immersive-ar / immersive-vr).
 * Se importa dinámicamente (lazy) solo al ingresar a la sección 3.3 o activar la Capa 3,
 * evitando descargar Three.js mientras el estudiante explora 3.1 y 3.2.
 * Libera por completo WebGL, geometrías, materiales, observadores y sesión XR en dispose().
 */

import * as THREE from 'three';

export interface XRStageCallbacks {
  getAudioEnergy?: () => number;
  onStatusChange?: (status: string) => void;
  onXRCapability?: (mode: 'immersive-ar' | 'immersive-vr' | 'none') => void;
  onXRSessionState?: (inSession: boolean) => void;
}

export class Unit3XRStage {
  private container: HTMLElement;
  private canvas: HTMLCanvasElement;
  private callbacks: XRStageCallbacks;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private rig: THREE.Group | null = null;
  private rings: THREE.Mesh[] = [];
  private coreMesh: THREE.Mesh | null = null;
  private wireMesh: THREE.LineSegments | null = null;
  private nodesGroup: THREE.Group | null = null;
  private ambientLight: THREE.AmbientLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;

  private geometries: THREE.BufferGeometry[] = [];
  private materials: THREE.Material[] = [];

  private ro: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private reducedMotionQuery: MediaQueryList | null = null;
  private reducedMotion = false;
  private xrMode: 'immersive-ar' | 'immersive-vr' | 'none' = 'none';
  private activeSession: XRSession | null = null;

  private rotY = 0.45;
  private rotX = 0.26;
  private targetRotY = 0.45;
  private targetRotX = 0.26;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;
  private elapsed = 0;
  private lastTime = 0;
  private paused = false;
  private disposed = false;

  private cleanupListeners: Array<() => void> = [];

  constructor(container: HTMLElement, canvas: HTMLCanvasElement, callbacks: XRStageCallbacks = {}) {
    this.container = container;
    this.canvas = canvas;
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
        powerPreference: 'low-power',
      });
    } catch {
      this.callbacks.onStatusChange?.('WebGL no disponible en este navegador.');
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.xr.enabled = true;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 40);
    camera.position.set(0, 0.18, 4.35);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    const keyLight = new THREE.DirectionalLight(0xfff5d6, 1.35);
    keyLight.position.set(3.2, 4.4, 3.8);
    const rimLight = new THREE.PointLight(0x10b981, 1.15, 16);
    rimLight.position.set(-3.2, -1.8, 2.2);
    scene.add(ambientLight, keyLight, rimLight);

    // Artefacto simbólico de convergencia multimedia (3 capas acumulativas + 6 etapas MEDESME/AESS)
    const rig = new THREE.Group();
    scene.add(rig);

    const coreGeo = new THREE.IcosahedronGeometry(0.74, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x00643a,
      roughness: 0.32,
      metalness: 0.25,
      emissive: 0x002d1a,
      emissiveIntensity: 0.35,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.92, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.88,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    rig.add(wireMesh);

    // Tres anillos orbitales: 3.1 Textura (verde), 3.2 Audio (oro), 3.3 RA/RV (esmeralda luminoso)
    const ringConfigs = [
      { radius: 1.24, tube: 0.024, color: 0x008750, tiltX: 1.12, tiltZ: 0.24 },
      { radius: 1.52, tube: 0.022, color: 0xd4af37, tiltX: -0.78, tiltZ: 0.58 },
      { radius: 1.78, tube: 0.018, color: 0x34d399, tiltX: 0.42, tiltZ: -0.92 },
    ];

    const rings: THREE.Mesh[] = [];
    for (const cfg of ringConfigs) {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 72);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.28,
        metalness: 0.55,
        emissive: cfg.color,
        emissiveIntensity: 0.18,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      rig.add(rMesh);
      rings.push(rMesh);
      this.geometries.push(rGeo);
      this.materials.push(rMat);
    }

    // 6 nodos orbitales representando las 6 etapas de planeación (MEDESME + ISO + AESS)
    const nodesGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf4e8c1,
      roughness: 0.2,
      metalness: 0.4,
      emissive: 0xd4af37,
      emissiveIntensity: 0.35,
    });
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(
        Math.cos(angle) * 1.52,
        Math.sin(angle * 2) * 0.32,
        Math.sin(angle) * 1.52,
      );
      nodesGroup.add(node);
    }
    rig.add(nodesGroup);

    this.geometries.push(coreGeo, wireGeo, nodeGeo);
    this.materials.push(coreMat, wireMat, nodeMat);

    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.rig = rig;
    this.rings = rings;
    this.coreMesh = coreMesh;
    this.wireMesh = wireMesh;
    this.nodesGroup = nodesGroup;
    this.ambientLight = ambientLight;
    this.keyLight = keyLight;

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
    this.renderer.setAnimationLoop((now) => this.tick(now));
    this.detectXRCapability();
    this.callbacks.onStatusChange?.('Escena 3D activa · Arrastra o usa flechas para explorar.');
    return true;
  }

  private syncTheme(): void {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (this.ambientLight) this.ambientLight.intensity = isDark ? 0.78 : 1.05;
    if (this.keyLight) this.keyLight.intensity = isDark ? 1.45 : 1.25;
    if (this.wireMesh) {
      const mat = this.wireMesh.material as THREE.LineBasicMaterial;
      mat.color.setHex(isDark ? 0xd4af37 : 0x004d2c);
      mat.opacity = isDark ? 0.9 : 0.72;
    }
  }

  private bindInteractions(): void {
    const onPointerDown = (e: PointerEvent) => {
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.container.classList.add('is-dragging');
      try {
        this.container.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.targetRotY += dx * 0.01;
      this.targetRotX = Math.max(-1.15, Math.min(1.15, this.targetRotX + dy * 0.008));
    };

    const stopDrag = () => {
      this.dragging = false;
      this.container.classList.remove('is-dragging');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') this.targetRotY -= 0.24;
      else if (e.key === 'ArrowRight') this.targetRotY += 0.24;
      else if (e.key === 'ArrowUp') this.targetRotX = Math.max(-1.15, this.targetRotX - 0.18);
      else if (e.key === 'ArrowDown') this.targetRotX = Math.min(1.15, this.targetRotX + 0.18);
      else if (e.key === 'r' || e.key === 'R') this.resetView();
      else return;
      e.preventDefault();
    };

    this.container.addEventListener('pointerdown', onPointerDown);
    this.container.addEventListener('pointermove', onPointerMove);
    this.container.addEventListener('pointerup', stopDrag);
    this.container.addEventListener('pointercancel', stopDrag);
    this.container.addEventListener('keydown', onKeyDown);

    this.cleanupListeners.push(() => {
      this.container.removeEventListener('pointerdown', onPointerDown);
      this.container.removeEventListener('pointermove', onPointerMove);
      this.container.removeEventListener('pointerup', stopDrag);
      this.container.removeEventListener('pointercancel', stopDrag);
      this.container.removeEventListener('keydown', onKeyDown);
    });
  }

  private resize(): void {
    if (!this.renderer || !this.camera || this.renderer.xr.isPresenting) return;
    const w = this.container.clientWidth || 560;
    const h = this.container.clientHeight || 320;
    this.camera.aspect = w / h;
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
      if (!this.dragging) {
        this.targetRotY += dt * (0.28 + audioEnergy * 0.42);
      }
    }

    const ease = this.reducedMotion ? 1 : 0.14;
    this.rotY += (this.targetRotY - this.rotY) * ease;
    this.rotX += (this.targetRotX - this.rotX) * ease;

    this.rig.rotation.y = this.rotY;
    this.rig.rotation.x = this.rotX;

    // Pulso sutil acoplado a la Capa 2 (Audio) cuando no se pide movimiento reducido
    const pulse = this.reducedMotion ? 1 : 1 + audioEnergy * 0.14;
    if (this.coreMesh) {
      this.coreMesh.scale.setScalar(pulse);
    }
    if (this.wireMesh) {
      this.wireMesh.scale.setScalar(1 + (pulse - 1) * 1.15);
    }

    if (!this.reducedMotion) {
      if (this.rings[0]) this.rings[0].rotation.z += dt * (0.25 + audioEnergy * 0.6);
      if (this.rings[1]) this.rings[1].rotation.y -= dt * (0.32 + audioEnergy * 0.75);
      if (this.rings[2]) this.rings[2].rotation.x += dt * (0.22 + audioEnergy * 0.55);
      if (this.nodesGroup) this.nodesGroup.rotation.y -= dt * 0.35;
    }

    this.renderer.render(this.scene, this.camera);
  }

  private async detectXRCapability(): Promise<void> {
    if (!('xr' in navigator) || !navigator.xr) {
      this.xrMode = 'none';
      this.callbacks.onXRCapability?.('none');
      return;
    }

    try {
      if (await navigator.xr.isSessionSupported('immersive-ar')) {
        this.xrMode = 'immersive-ar';
        this.callbacks.onXRCapability?.('immersive-ar');
        return;
      }
      if (await navigator.xr.isSessionSupported('immersive-vr')) {
        this.xrMode = 'immersive-vr';
        this.callbacks.onXRCapability?.('immersive-vr');
        return;
      }
    } catch {}

    this.xrMode = 'none';
    this.callbacks.onXRCapability?.('none');
  }

  public async toggleXRSession(): Promise<void> {
    if (this.activeSession) {
      await this.activeSession.end();
      return;
    }
    if (!this.renderer || !this.rig || this.xrMode === 'none' || !navigator.xr) {
      return;
    }

    try {
      const sessionInit: XRSessionInit =
        this.xrMode === 'immersive-ar'
          ? { optionalFeatures: ['local-floor', 'bounded-floor'] }
          : { optionalFeatures: ['local-floor'] };
      const session = await navigator.xr.requestSession(this.xrMode, sessionInit);
      this.activeSession = session;

      // Posicionar el artefacto a 1.45 m frente al usuario en el espacio real/virtual
      this.rig.position.set(0, 0, -1.45);
      this.rig.scale.setScalar(0.32);

      session.addEventListener('end', () => {
        this.activeSession = null;
        if (this.rig) {
          this.rig.position.set(0, 0, 0);
          this.rig.scale.setScalar(1);
        }
        this.callbacks.onXRSessionState?.(false);
        this.callbacks.onStatusChange?.('Sesión inmersiva finalizada · Vista 3D restaurada.');
        this.resize();
      });

      this.renderer.xr.setReferenceSpaceType('local');
      await this.renderer.xr.setSession(session);
      this.callbacks.onXRSessionState?.(true);
      this.callbacks.onStatusChange?.(
        this.xrMode === 'immersive-ar'
          ? 'Sesión de Realidad Aumentada (WebXR) activa.'
          : 'Sesión de Realidad Virtual (WebXR) activa.',
      );
    } catch {
      this.callbacks.onStatusChange?.(
        'No se pudo iniciar WebXR en este dispositivo. Continúa explorando el visor 3D interactivo.',
      );
    }
  }

  public resetView(): void {
    this.targetRotY = 0.45;
    this.targetRotX = 0.26;
  }

  public dispose(): void {
    this.disposed = true;

    if (this.activeSession) {
      this.activeSession.end().catch(() => {});
      this.activeSession = null;
    }

    this.ro?.disconnect();
    this.ro = null;
    this.themeObserver?.disconnect();
    this.themeObserver = null;

    for (const fn of this.cleanupListeners) fn();
    this.cleanupListeners = [];

    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.renderer.dispose();
      this.renderer = null;
    }

    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
    this.geometries = [];
    this.materials = [];
    this.rings = [];
    this.scene = null;
    this.camera = null;
    this.rig = null;
  }
}
