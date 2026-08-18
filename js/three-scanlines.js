/**
 * Three.js Scanline Engine (Twenty.com Style)
 * 1:1 Twenty.com 3D Disconnected Scanline Objects:
 * - Card 1: 3D High-Res Scanline Lightning Bolt (1:1 from User Screenshot)
 * - Card 2: 3D High-Res Open Padlock with Keyhole & Rounded U-Bottom
 * - Card 3: 3D High-Res Brilliant Diamond
 * High-resolution fine scanlines, rich dark cobalt blue contrast, and calm luxury rotation.
 */

class ScanlineVisuals {
  constructor() {
    this.heroCanvasContainer = document.getElementById('hero-scanline-canvas');
    this.bentoContainers = {
      lightning: document.getElementById('canvas-lightning'), // Card 1: Lightning Blitz
      padlock: document.getElementById('canvas-padlock'),     // Card 2: Open Padlock
      monolith: document.getElementById('canvas-monolith')    // Card 3: Diamond
    };

    this.scenes = {};
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.initHeroWave();
    this.initBentoMeshes();
    this.animate();
  }

  setupEventListeners() {
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('resize', () => {
      this.onResize();
    });
  }

  /* =========================================================================
     1. Hero Section Scanline Wave
     ========================================================================= */
  initHeroWave() {
    if (!this.heroCanvasContainer) return;

    const width = this.heroCanvasContainer.clientWidth || window.innerWidth;
    const height = this.heroCanvasContainer.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 15, 38);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
    this.heroCanvasContainer.appendChild(renderer.domElement);

    const linesGroup = new THREE.Group();
    const numLines = 36;
    const segmentsPerLine = 70;
    const lineLength = 75;
    const depthSpacing = 1.3;

    const lineObjects = [];

    for (let i = 0; i < numLines; i++) {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array((segmentsPerLine + 1) * 3);
      const z = (i - numLines / 2) * depthSpacing;

      for (let j = 0; j <= segmentsPerLine; j++) {
        const x = (j / segmentsPerLine - 0.5) * lineLength;
        positions[j * 3] = x;
        positions[j * 3 + 1] = 0;
        positions[j * 3 + 2] = z;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const alpha = Math.max(0.12, 1 - Math.abs(i - numLines / 2) / (numLines / 2) * 0.7);
      const isAccent = i % 3 === 0;
      const color = isAccent ? new THREE.Color('#1E3FA8') : new THREE.Color('#94A3B8');

      const material = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: isAccent ? alpha * 0.85 : alpha * 0.35,
        linewidth: 1.5
      });

      const line = new THREE.Line(geometry, material);
      linesGroup.add(line);
      lineObjects.push({ line, baseZ: z });
    }

    scene.add(linesGroup);

    this.scenes.hero = {
      scene,
      camera,
      renderer,
      linesGroup,
      lineObjects,
      segmentsPerLine,
      lineLength,
      clock: new THREE.Clock()
    };
  }

  /* =========================================================================
     2. Bento Grid Scanline 3D Meshes (Twenty Blue #3154F5 Scanlines)
     ========================================================================= */
  initBentoMeshes() {
    // Custom High-Res Scanline Shader Material: Screen-Space Horizontal Scanlines in #3154F5
    const createScanlineShader = (colorHex = '#3154F5', density = 10.5, thickness = 0.40) => {
      return new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(colorHex) },
          uDensity: { value: density },
          uThickness: { value: thickness },
          uOpacity: { value: 0.98 }
        },
        vertexShader: `
          varying vec3 vViewPos;
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPos = mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uDensity;
          uniform float uThickness;
          uniform float uOpacity;
          varying vec3 vViewPos;
          varying vec3 vNormal;

          void main() {
            // View-Space Slicing: Scanlines ALWAYS remain 100% horizontal and 100% continuous from left to right (durchgängig wie in Bild 2)!
            float scanline = fract((vViewPos.y + 20.0) * uDensity);
            if (scanline > uThickness) {
              discard; // Crisp open spacing between solid horizontal lines
            }

            // High-contrast smooth 3D lighting without any vertical line breaks
            float lighting = dot(vNormal, normalize(vec3(0.5, 0.8, 0.9)));
            float diff = max(lighting, 0.0) * 0.35 + 0.65;
            float rim = 1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
            float rimLight = pow(rim, 2.5) * 0.25;

            vec3 finalColor = uColor * (diff + rimLight);
            gl_FragColor = vec4(finalColor, uOpacity);
          }
        `,
        transparent: true,
        side: THREE.DoubleSide
      });
    };

    // Helper to setup card canvas with high-res rendering & 3D drag controls
    const setupInteractiveCardScene = (container, meshBuilder, initialRotation = { x: 0, y: 0, z: 0 }) => {
      if (!container) return null;
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 210;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 6.8);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const meshGroup = new THREE.Group();
      const mesh = meshBuilder(createScanlineShader);
      meshGroup.add(mesh);
      
      // Set initial orientation exactly as in showcase screenshot
      meshGroup.rotation.set(initialRotation.x || 0, initialRotation.y || 0, initialRotation.z || 0);
      scene.add(meshGroup);

      let isVisible = false;
      let hasStarted = false;

      // Track viewport visibility: objects ONLY start moving once scrolled into view!
      if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              isVisible = true;
              hasStarted = true;
            } else {
              isVisible = false;
            }
          });
        }, { threshold: 0.05 });
        observer.observe(container);
      } else {
        isVisible = true;
        hasStarted = true;
      }

      // Interactive 3D Drag & Rotate
      let isDragging = false;
      let previousPointer = { x: 0, y: 0 };
      let velocity = { x: 0, y: 0 };
      let isHovered = false;

      const onPointerDown = (e) => {
        isDragging = true;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        previousPointer = { x: clientX, y: clientY };
        velocity = { x: 0, y: 0 };
        container.style.cursor = 'grabbing';
      };

      const onPointerMove = (e) => {
        if (!isDragging) return;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - previousPointer.x;
        const deltaY = clientY - previousPointer.y;

        velocity.x = deltaY * 0.007;
        velocity.y = deltaX * 0.007;

        meshGroup.rotation.y += velocity.y;
        meshGroup.rotation.x += velocity.x;

        meshGroup.rotation.x = Math.max(-1.2, Math.min(1.2, meshGroup.rotation.x));

        previousPointer = { x: clientX, y: clientY };
      };

      const onPointerUp = () => {
        isDragging = false;
        container.style.cursor = 'grab';
      };

      container.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mousemove', onPointerMove);
      window.addEventListener('mouseup', onPointerUp);

      container.addEventListener('touchstart', onPointerDown, { passive: true });
      window.addEventListener('touchmove', onPointerMove, { passive: true });
      window.addEventListener('touchend', onPointerUp);

      container.parentElement.addEventListener('mouseenter', () => { isHovered = true; });
      container.parentElement.addEventListener('mouseleave', () => { isHovered = false; });

      return {
        scene,
        camera,
        renderer,
        meshGroup,
        initialRotation,
        isHovered: () => isHovered,
        isDragging: () => isDragging,
        isVisible: () => isVisible,
        hasStarted: () => hasStarted,
        getVelocity: () => velocity,
        setVelocity: (v) => { velocity = v; }
      };
    };

    // 1. CARD 1: 3D Scanline Lightning Bolt / Blitz (1:1 from User Reference Image)
    if (this.bentoContainers.lightning) {
      this.scenes.lightning = setupInteractiveCardScene(this.bentoContainers.lightning, (shader) => {
        const shape = new THREE.Shape();
        // Exact 1:1 lightning bolt silhouette from user reference screenshot
        shape.moveTo(-0.05, 2.3);
        shape.lineTo(0.75, 2.3);
        shape.lineTo(0.35, 0.45);
        shape.lineTo(1.15, 0.65);
        shape.lineTo(-0.25, -2.4);
        shape.lineTo(0.12, -0.2);
        shape.lineTo(-0.65, -0.2);
        shape.closePath();

        const extrudeSettings = {
          depth: 0.35,
          bevelEnabled: false
        };
        const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
        geom.center();

        const mat = shader('#3154F5', 11.5, 0.40);
        const mesh = new THREE.Mesh(geom, mat);
        return mesh;
      }, { x: 0, y: 0, z: 0 });
    }

    // 2. CARD 2: 3D Open Padlock with Keyhole & Soft Rounded U-Bottom
    if (this.bentoContainers.padlock) {
      this.scenes.padlock = setupInteractiveCardScene(this.bentoContainers.padlock, (shader) => {
        const group = new THREE.Group();

        // Lock Body with Soft Rounded U-Bottom
        const bodyShape = new THREE.Shape();
        const w = 1.35;
        const topY = 0.45;
        const bottomY = -1.45;
        const cornerR = 0.35;

        bodyShape.moveTo(-w + cornerR, topY);
        bodyShape.lineTo(w - cornerR, topY);
        bodyShape.quadraticCurveTo(w, topY, w, topY - cornerR);
        bodyShape.lineTo(w, bottomY + 0.65);
        bodyShape.quadraticCurveTo(w, bottomY, 0, bottomY);
        bodyShape.quadraticCurveTo(-w, bottomY, -w, bottomY + 0.65);
        bodyShape.lineTo(-w, topY - cornerR);
        bodyShape.quadraticCurveTo(-w, topY, -w + cornerR, topY);

        const keyhole = new THREE.Path();
        keyhole.absarc(0, -0.28, 0.26, 0, Math.PI * 2, true);
        keyhole.moveTo(-0.1, -0.28);
        keyhole.lineTo(-0.15, -0.82);
        keyhole.lineTo(0.15, -0.82);
        keyhole.lineTo(0.1, -0.28);
        bodyShape.holes.push(keyhole);

        const extrudeSettings = {
          depth: 0.45,
          bevelEnabled: false
        };
        const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
        bodyGeo.center();
        const bodyMat = shader('#3154F5', 11.5, 0.40);
        const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
        bodyMesh.position.y = -0.3;
        group.add(bodyMesh);

        // Open Shackle
        const shacklePoints = [
          new THREE.Vector3(-0.72, 0.1, 0),
          new THREE.Vector3(-0.72, 1.0, 0),
          new THREE.Vector3(-0.55, 1.85, 0),
          new THREE.Vector3(0, 2.1, 0),
          new THREE.Vector3(0.55, 1.85, 0),
          new THREE.Vector3(0.72, 1.1, 0),
          new THREE.Vector3(0.72, 0.65, 0)
        ];
        const shackleCurve = new THREE.CatmullRomCurve3(shacklePoints);
        const shackleGeo = new THREE.TubeGeometry(shackleCurve, 40, 0.16, 12, false);
        const shackleMat = shader('#3154F5', 11.5, 0.40);
        const shackleMesh = new THREE.Mesh(shackleGeo, shackleMat);
        shackleMesh.position.y = 0.05;
        group.add(shackleMesh);

        return group;
      }, { x: 0, y: 0, z: 0 });
    }

    // 3. CARD 3: 3D Brilliant Diamond
    if (this.bentoContainers.monolith) {
      this.scenes.monolith = setupInteractiveCardScene(this.bentoContainers.monolith, (shader) => {
        const points = [];
        points.push(new THREE.Vector2(0.001, 1.05));
        points.push(new THREE.Vector2(1.05, 1.05));
        points.push(new THREE.Vector2(2.1, 0.3));
        points.push(new THREE.Vector2(0.001, -1.85));
        
        const diamondGeo = new THREE.LatheGeometry(points, 8);
        diamondGeo.computeVertexNormals();

        const mat = shader('#3154F5', 11.5, 0.40);
        const mesh = new THREE.Mesh(diamondGeo, mat);
        mesh.position.y = 0.1;
        return mesh;
      }, { x: 0.18, y: 0, z: 0 });
    }
  }

  /* =========================================================================
     Animation Loop with Physics Momentum & Inertia (Calm Luxury Speed)
     ========================================================================= */
  animate() {
    requestAnimationFrame(() => this.animate());

    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // 1. Render Hero Wave
    if (this.scenes.hero) {
      const { scene, camera, renderer, lineObjects, segmentsPerLine, lineLength, clock } = this.scenes.hero;
      const elapsedTime = clock.getElapsedTime();

      lineObjects.forEach((item, lineIndex) => {
        const positions = item.line.geometry.attributes.position.array;
        const z = item.baseZ;

        for (let j = 0; j <= segmentsPerLine; j++) {
          const x = (j / segmentsPerLine - 0.5) * lineLength;
          const wave1 = Math.sin(x * 0.12 + elapsedTime * 0.8 + z * 0.15) * 1.8;
          const wave2 = Math.cos(x * 0.08 - elapsedTime * 0.5 + z * 0.1) * 1.2;
          const mouseDist = Math.sqrt(Math.pow(x - this.mouse.x * 20, 2) + Math.pow(z - this.mouse.y * 10, 2));
          const mouseEffect = Math.sin(Math.max(0, 15 - mouseDist) * 0.4) * 1.5;

          positions[j * 3 + 1] = wave1 + wave2 + mouseEffect;
        }

        item.line.geometry.attributes.position.needsUpdate = true;
      });

      camera.position.x = this.mouse.x * 3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    // 2. Render Bento Meshes with 3D Dragging & Inertia
    ['lightning', 'padlock', 'monolith'].forEach((key) => {
      const cardObj = this.scenes[key];
      if (cardObj) {
        const { scene, camera, renderer, meshGroup, isHovered, isDragging, isVisible, hasStarted, getVelocity, setVelocity } = cardObj;
        
        // Before the card is first viewed in viewport, freeze strictly in 1:1 screenshot pose!
        if (!hasStarted()) {
          meshGroup.rotation.y = (cardObj.initialRotation && cardObj.initialRotation.y) || 0;
          meshGroup.rotation.x = (cardObj.initialRotation && cardObj.initialRotation.x) || 0;
          renderer.render(scene, camera);
          return;
        }

        if (!isDragging()) {
          const vel = getVelocity();
          meshGroup.rotation.y += vel.y;
          meshGroup.rotation.x += vel.x;
          
          setVelocity({
            x: vel.x * 0.93,
            y: vel.y * 0.93
          });

          // Calm luxury rotation speed only when visible in viewport
          if (isVisible()) {
            const ambientSpeed = isHovered() ? 0.0035 : 0.0018;
            if (Math.abs(vel.y) < 0.0005) {
              meshGroup.rotation.y += ambientSpeed;
            }
          }

          meshGroup.position.y = Math.sin(Date.now() * 0.0008 + (key === 'padlock' ? 1.5 : (key === 'monolith' ? 3.0 : 0))) * 0.08;
        }

        renderer.render(scene, camera);
      }
    });
  }

  onResize() {
    if (this.scenes.hero && this.heroCanvasContainer) {
      const width = this.heroCanvasContainer.clientWidth;
      const height = this.heroCanvasContainer.clientHeight;
      this.scenes.hero.camera.aspect = width / height;
      this.scenes.hero.camera.updateProjectionMatrix();
      this.scenes.hero.renderer.setSize(width, height);
    }

    ['lightning', 'padlock', 'monolith'].forEach((key) => {
      const cardObj = this.scenes[key];
      const container = this.bentoContainers[key];
      if (cardObj && container) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        cardObj.camera.aspect = width / height;
        cardObj.camera.updateProjectionMatrix();
        cardObj.renderer.setSize(width, height);
      }
    });
  }
}

// Instantiate once DOM is ready or immediately
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.scanlineEngine = new ScanlineVisuals();
  });
} else {
  window.scanlineEngine = new ScanlineVisuals();
}
