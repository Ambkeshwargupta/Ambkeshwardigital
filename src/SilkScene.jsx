import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const vertexShader = [
  'uniform float uTime;',
  'uniform vec2 uPointer;',
  'uniform float uSpeed;',
  'varying vec2 vUv;',
  'varying float vHeight;',
  'varying vec3 vWorld;',
  'void main() {',
  '  vUv = uv;',
  '  vec3 p = position;',
  '  float a = sin(uv.x * 8.2 + uTime * 0.17 + sin(uv.y * 4.4) * 0.7);',
  '  float b = cos(uv.y * 9.8 - uTime * 0.13 + uv.x * 2.2);',
  '  float c = sin((uv.x + uv.y * 0.68) * 15.0 + uTime * 0.1);',
  '  float cursor = exp(-distance(uv, uPointer) * 4.8);',
  '  float fold = a * 0.16 + b * 0.12 + c * 0.038;',
  '  fold += sin((uv.x * 3.6 - uv.y * 2.7) + uTime * 0.22) * cursor * (0.055 + uSpeed * 0.13);',
  '  p.z += fold;',
  '  p.y += sin(uv.x * 4.8 + uTime * 0.09) * 0.11;',
  '  p.x += cos(uv.y * 5.1 - uTime * 0.08) * 0.05;',
  '  vHeight = fold;',
  '  vec4 worldPosition = modelMatrix * vec4(p, 1.0);',
  '  vWorld = worldPosition.xyz;',
  '  gl_Position = projectionMatrix * viewMatrix * worldPosition;',
  '}'
].join('\\n');

const fragmentShader = [
  'uniform float uOpacity;',
  'uniform float uWarmth;',
  'varying vec2 vUv;',
  'varying float vHeight;',
  'varying vec3 vWorld;',
  'void main() {',
  '  vec3 viewDirection = normalize(cameraPosition - vWorld);',
  '  vec3 normal = normalize(cross(dFdx(vWorld), dFdy(vWorld)));',
  '  if (!gl_FrontFacing) normal *= -1.0;',
  '  float facing = abs(dot(normal, viewDirection));',
  '  float fresnel = pow(1.0 - facing, 2.25);',
  '  float foldLight = smoothstep(-0.19, 0.23, vHeight);',
  '  float thread = pow(1.0 - abs(sin(vUv.x * 132.0 + vHeight * 24.0)), 14.0);',
  '  float reflection = pow(max(dot(reflect(normalize(vec3(-0.2, 0.42, 0.88)), normal), viewDirection), 0.0), 15.0);',
  '  float sheen = clamp(fresnel * 0.39 + reflection * 0.38 + foldLight * 0.31 + thread * 0.11, 0.0, 1.0);',
  '  vec3 shadowGold = vec3(0.045, 0.036, 0.025);',
  '  vec3 bronze = vec3(0.25, 0.18, 0.095);',
  '  vec3 champagne = vec3(0.58, 0.43, 0.23);',
  '  vec3 silkLight = vec3(0.80, 0.68, 0.47);',
  '  vec3 colour = mix(shadowGold, bronze, smoothstep(0.08, 0.78, sheen));',
  '  colour = mix(colour, champagne, smoothstep(0.32, 0.9, sheen) * (0.56 + uWarmth * 0.22));',
  '  colour = mix(colour, silkLight, pow(sheen, 5.0) * 0.48);',
  '  colour += vec3(0.12, 0.09, 0.045) * thread * 0.42;',
  '  float edge = smoothstep(0.0, 0.11, min(min(vUv.x, 1.0-vUv.x), min(vUv.y, 1.0-vUv.y)));',
  '  gl_FragColor = vec4(colour, (0.24 + sheen * 0.3) * edge * uOpacity);',
  '  #include <tonemapping_fragment>',
  '  #include <colorspace_fragment>',
  '}'
].join('\\n');

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function SilkScene() {
  const host = useRef(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 760px)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 80);
    camera.position.set(0, 0, 17.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !mobile,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true
      });
    } catch {
      root.classList.add('global-world-fallback');
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    root.appendChild(renderer.domElement);

    const world = {
      cameraZ: 17.5,
      silkX: 0,
      silkY: 0,
      silkScale: 1,
      silkOpacity: 0.9,
      warmth: 0.12,
      ringX: mobile ? 2.05 : 4.25,
      ringY: mobile ? 1.2 : 0.35,
      ringZ: 1.15,
      ringScale: mobile ? 0.58 : 0.94,
      ringOpacity: mobile ? 0.88 : 1,
      dustOpacity: mobile ? 0.3 : 0.52,
      ribbonOpacity: 0,
      processProgress: 0
    };

    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    const planeGeometry = new THREE.PlaneGeometry(24, 17, mobile ? 58 : 116, mobile ? 42 : 82);
    const silkUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uSpeed: { value: 0 },
      uOpacity: { value: world.silkOpacity },
      uWarmth: { value: world.warmth }
    };
    const silkMaterial = new THREE.ShaderMaterial({
      uniforms: silkUniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const silk = new THREE.Mesh(planeGeometry, silkMaterial);
    silk.rotation.set(-0.16, -0.12, -0.06);
    silk.position.set(0, 0, -2.8);
    scene.add(silk);

    let environmentTexture = null;
    let pmrem = null;
    if (!mobile) {
      try {
        pmrem = new THREE.PMREMGenerator(renderer);
        const environment = new RoomEnvironment();
        environmentTexture = pmrem.fromScene(environment, 0.04).texture;
        scene.environment = environmentTexture;
        pmrem.dispose();
      } catch {
        environmentTexture = null;
      }
    }

    scene.add(new THREE.AmbientLight(0xfff1d8, mobile ? 1.1 : 0.7));
    const keyLight = new THREE.PointLight(0xf0c878, mobile ? 7 : 10, 32);
    keyLight.position.set(4, 5, 7);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xffe9bd, mobile ? 3 : 4.8, 24);
    rimLight.position.set(-5, -2, 5);
    scene.add(rimLight);

    const ringGroup = new THREE.Group();
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc89a3c,
      metalness: mobile ? 0.78 : 0.96,
      roughness: mobile ? 0.25 : 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.65,
      transparent: true,
      opacity: world.ringOpacity
    });
    const rimMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf0d28a,
      metalness: 0.94,
      roughness: 0.2,
      envMapIntensity: 1.9,
      transparent: true,
      opacity: world.ringOpacity
    });
    const ringBand = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.12, 24, mobile ? 72 : 128), goldMaterial);
    ringGroup.add(ringBand);
    const fineRim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.026, 10, mobile ? 56 : 96), rimMaterial);
    fineRim.position.z = 0.035;
    ringGroup.add(fineRim);

    const gemstoneMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf5dfad,
      metalness: mobile ? 0.12 : 0.04,
      roughness: 0.055,
      transmission: mobile ? 0 : 0.56,
      thickness: 0.7,
      ior: 2.05,
      envMapIntensity: 2,
      transparent: true,
      opacity: world.ringOpacity
    });
    const gemstone = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), gemstoneMaterial);
    gemstone.position.set(0.68, 0.72, 0.12);
    gemstone.rotation.set(0.2, 0.2, 0.7);
    ringGroup.add(gemstone);

    const prongMaterial = new THREE.MeshStandardMaterial({
      color: 0xe5c276,
      metalness: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: world.ringOpacity
    });
    for (let index = 0; index < 4; index += 1) {
      const angle = (Math.PI / 4) + index * (Math.PI / 2);
      const prong = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), prongMaterial);
      prong.position.set(0.68 + Math.cos(angle) * 0.19, 0.72 + Math.sin(angle) * 0.19, 0.1);
      ringGroup.add(prong);
    }
    ringGroup.rotation.set(0.58, -0.24, -0.48);
    scene.add(ringGroup);

    const particleCount = mobile ? 76 : 260;
    const particlePositions = new Float32Array(particleCount * 3);
    let seed = 29;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (random() - 0.5) * 23;
      particlePositions[index * 3 + 1] = (random() - 0.5) * 15;
      particlePositions[index * 3 + 2] = (random() - 0.5) * 11;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd8b36c,
      size: mobile ? 0.045 : 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: world.dustOpacity,
      depthWrite: false
    });
    const dust = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(dust);

    const ribbonX = mobile ? 2.25 : 5.1;
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ribbonX + 0.12, -7.3, -0.5),
      new THREE.Vector3(ribbonX - 0.48, -4.7, -0.1),
      new THREE.Vector3(ribbonX + 0.38, -2.0, -0.35),
      new THREE.Vector3(ribbonX - 0.28, 0.7, -0.2),
      new THREE.Vector3(ribbonX + 0.42, 3.5, -0.45),
      new THREE.Vector3(ribbonX - 0.08, 7.1, -0.2)
    ]);
    const ribbonGeometry = new THREE.TubeGeometry(ribbonCurve, mobile ? 72 : 144, mobile ? 0.018 : 0.022, 7, false);
    const ribbonMaterial = new THREE.MeshStandardMaterial({
      color: 0xb98b43,
      metalness: 0.75,
      roughness: 0.25,
      emissive: 0x6e4c1d,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const ribbon = new THREE.Mesh(ribbonGeometry, ribbonMaterial);
    ribbonGeometry.setDrawRange(0, 0);
    scene.add(ribbon);

    const markerMaterial = new THREE.MeshStandardMaterial({
      color: 0xd5ae63,
      metalness: 0.55,
      roughness: 0.28,
      emissive: 0x8a6126,
      emissiveIntensity: 0.12
    });
    const markerGeometry = new THREE.SphereGeometry(mobile ? 0.055 : 0.07, 12, 12);
    const markers = [0.16, 0.39, 0.62, 0.85].map(position => {
      const marker = new THREE.Mesh(markerGeometry, markerMaterial.clone());
      marker.position.copy(ribbonCurve.getPointAt(position));
      scene.add(marker);
      return marker;
    });

    let pointerX = 0;
    let pointerY = 0;
    let targetSpeed = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerAt = 0;
    let elapsed = 0;
    let lastFrameAt = 0;
    let frame = 0;
    let disposed = false;

    const updateScene = (now = performance.now()) => {
      elapsed += reduced ? 0 : 0.016;
      silkUniforms.uTime.value = reduced ? 0 : elapsed;
      silkUniforms.uPointer.value.set(0.5 + pointerX * 0.32, 0.5 - pointerY * 0.32);
      silkUniforms.uSpeed.value += (targetSpeed - silkUniforms.uSpeed.value) * 0.12;
      targetSpeed *= 0.9;
      silkUniforms.uOpacity.value = world.silkOpacity;
      silkUniforms.uWarmth.value = world.warmth;
      silk.position.set(world.silkX + pointerX * 0.42, world.silkY + pointerY * 0.22, -2.8);
      silk.scale.setScalar(world.silkScale);
      camera.position.z = world.cameraZ;
      camera.position.x = pointerX * (mobile ? 0.08 : 0.2);
      camera.position.y = pointerY * (mobile ? 0.05 : 0.13);
      camera.lookAt(0, 0, 0);

      ringGroup.position.set(world.ringX + pointerX * (mobile ? 0.03 : 0.13), world.ringY - pointerY * (mobile ? 0.03 : 0.1), world.ringZ);
      ringGroup.scale.setScalar(world.ringScale);
      ringGroup.rotation.x = 0.58 + (reduced ? 0 : pointerY * 0.2);
      ringGroup.rotation.y = -0.24 + (reduced ? 0 : pointerX * 0.32) + (reduced ? 0 : Math.sin(elapsed * 0.34) * 0.08);
      ringGroup.rotation.z = -0.48 + (reduced ? 0 : Math.cos(elapsed * 0.27) * 0.035);
      goldMaterial.opacity = world.ringOpacity;
      rimMaterial.opacity = world.ringOpacity;
      gemstoneMaterial.opacity = world.ringOpacity;
      prongMaterial.opacity = world.ringOpacity;
      particleMaterial.opacity = world.dustOpacity;
      dust.rotation.y = reduced ? 0 : elapsed * 0.018;
      dust.position.x = pointerX * (mobile ? 0.04 : 0.18);
      ribbonMaterial.opacity = world.ribbonOpacity;
      const drawCount = Math.floor((ribbonGeometry.index?.count || ribbonGeometry.attributes.position.count) * clamp(world.processProgress, 0, 1));
      ribbonGeometry.setDrawRange(0, drawCount);
      markers.forEach((marker, index) => {
        const progress = clamp((world.processProgress - (index * 0.23 + 0.08)) / 0.22, 0, 1);
        marker.material.emissiveIntensity = 0.12 + progress * 0.92;
        marker.scale.setScalar(0.72 + progress * 0.6);
      });
      if (now) renderer.render(scene, camera);
    };

    const resize = () => {
      if (disposed) return;
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      updateScene();
    };

    const onPointerMove = event => {
      if (mobile || reduced) return;
      const x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const y = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      const now = performance.now();
      if (lastPointerAt) {
        const speed = Math.hypot(x - lastPointerX, y - lastPointerY) / Math.max(0.016, (now - lastPointerAt) / 1000);
        targetSpeed = clamp(speed * 0.045, 0, 1);
      }
      pointerX = x;
      pointerY = y;
      lastPointerX = x;
      lastPointerY = y;
      lastPointerAt = now;
    };

    const onScrollUpdate = () => {
      if (reduced) return;
      updateScene();
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && reduced) updateScene();
    };

    let scrollContext;
    if (!reduced) {
      scrollContext = gsap.context(() => {
        gsap.fromTo(world, {
          cameraZ: 17.5, silkX: 0, silkY: 0, silkScale: 1, silkOpacity: 0.9,
          warmth: 0.12, ringX: mobile ? 2.05 : 4.25, ringY: mobile ? 1.2 : 0.35,
          ringScale: mobile ? 0.58 : 0.94, ringOpacity: mobile ? 0.88 : 1, dustOpacity: mobile ? 0.3 : 0.52
        }, {
          cameraZ: 20.5, silkX: -1.55, silkY: 0.15, silkScale: 1.2, silkOpacity: 0.56,
          warmth: 0.22, ringX: mobile ? 2.45 : 5.7, ringY: -0.45, ringScale: mobile ? 0.48 : 0.62,
          ringOpacity: 0.14, dustOpacity: mobile ? 0.16 : 0.26,
          ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.work-section', start: 'top bottom', end: 'top 18%', scrub: 1 }
        });
        gsap.fromTo(world, {
          cameraZ: 20.5, silkX: -1.55, silkY: 0.15, silkScale: 1.2, silkOpacity: 0.56,
          warmth: 0.22, ringX: mobile ? 2.45 : 5.7, ringY: -0.45, ringScale: mobile ? 0.48 : 0.62,
          ringOpacity: 0.14, dustOpacity: mobile ? 0.16 : 0.26
        }, {
          cameraZ: 17.4, silkX: 1.25, silkY: 0.35, silkScale: 1.08, silkOpacity: 0.68,
          warmth: 0.46, ringX: mobile ? -2.1 : -4.4, ringY: 0.55, ringScale: mobile ? 0.5 : 0.74,
          ringOpacity: 0.3, dustOpacity: mobile ? 0.21 : 0.42,
          ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.services-section', start: 'top bottom', end: 'top 20%', scrub: 1 }
        });
        gsap.fromTo(world, {
          cameraZ: 17.4, silkX: 1.25, silkY: 0.35, silkScale: 1.08, silkOpacity: 0.68,
          warmth: 0.46, ringX: mobile ? -2.1 : -4.4, ringY: 0.55, ringScale: mobile ? 0.5 : 0.74,
          ringOpacity: 0.3, dustOpacity: mobile ? 0.21 : 0.42
        }, {
          cameraZ: 19, silkX: -0.7, silkY: -0.18, silkScale: 1.16, silkOpacity: 0.26,
          warmth: 0.68, ringX: mobile ? 2.2 : 4.7, ringY: -0.25, ringScale: mobile ? 0.35 : 0.5,
          ringOpacity: 0.1, dustOpacity: 0.14,
          ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.process-section', start: 'top 80%', end: 'bottom 48%', scrub: 1 }
        });
        gsap.fromTo(world, { cameraZ: 19, silkX: -0.7, silkY: -0.18, silkScale: 1.16, silkOpacity: 0.26, warmth: 0.68, ringOpacity: 0.1, ribbonOpacity: 0.78, processProgress: 1, dustOpacity: 0.14 }, {
          cameraZ: 16.6, silkX: 0.2, silkY: -0.55, silkScale: 1.03, silkOpacity: 0.74,
          warmth: 0.88, ringX: mobile ? 1.9 : 3.8, ringY: 0.25, ringScale: mobile ? 0.4 : 0.58,
          ringOpacity: 0.38, dustOpacity: mobile ? 0.19 : 0.38, ribbonOpacity: 0, processProgress: 0,
          ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.contact-section', start: 'top bottom', end: 'top 22%', scrub: 1 }
        });
        gsap.fromTo(world, { ribbonOpacity: 0, processProgress: 0 }, {
          ribbonOpacity: 0.82, processProgress: 1,
          ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.process-section', start: 'top 80%', end: 'bottom 48%', scrub: 1 }
        });
      }, root);

      ScrollTrigger.addEventListener('refresh', onScrollUpdate);
      ScrollTrigger.addEventListener('update', onScrollUpdate);
    }

    let rafActive = false;
    const animate = now => {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      if (document.visibilityState === 'hidden') return;
      if (reduced) return;
      const frameInterval = mobile ? 1000 / 24 : 1000 / 36;
      if (now - lastFrameAt < frameInterval) return;
      const delta = lastFrameAt ? Math.min((now - lastFrameAt) / 1000, 0.05) : 0.016;
      lastFrameAt = now;
      elapsed += delta;
      updateScene(now);
    };
    const onContextLost = event => {
      event.preventDefault();
      root.classList.add('global-world-fallback');
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
    window.addEventListener('resize', resize, { passive: true });
    if (!mobile && !reduced) window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    updateScene(performance.now());
    if (!reduced) {
      frame = requestAnimationFrame(animate);
      rafActive = true;
    }

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      if (scrollContext) scrollContext.revert();
      if (!reduced) {
        ScrollTrigger.removeEventListener('refresh', onScrollUpdate);
        ScrollTrigger.removeEventListener('update', onScrollUpdate);
      }
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      planeGeometry.dispose();
      silkMaterial.dispose();
      ringBand.geometry.dispose();
      fineRim.geometry.dispose();
      gemstone.geometry.dispose();
      prongMaterial.dispose();
      goldMaterial.dispose();
      rimMaterial.dispose();
      gemstoneMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      ribbonGeometry.dispose();
      ribbonMaterial.dispose();
      markerGeometry.dispose();
      markers.forEach(marker => marker.material.dispose());
      scene.clear();
      environmentTexture?.dispose();
      pmrem?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      if (rafActive) rafActive = false;
    };
  }, []);

  return <div className="global-world" ref={host} aria-hidden="true" />;
}
