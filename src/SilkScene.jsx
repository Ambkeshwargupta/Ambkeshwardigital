import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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
  '  float a = sin(uv.x * 9.0 + uTime * 0.22 + sin(uv.y * 5.0) * 0.8);',
  '  float b = cos(uv.y * 11.0 - uTime * 0.17 + uv.x * 2.5);',
  '  float c = sin((uv.x + uv.y * 0.72) * 18.0 + uTime * 0.12);',
  '  float cursor = exp(-distance(uv, uPointer) * 5.2);',
  '  float fold = a * 0.115 + b * 0.10 + c * 0.035;',
  '  fold += sin((uv.x * 4.2 - uv.y * 3.0) + uTime * 0.28) * cursor * (0.09 + uSpeed * 0.12);',
  '  p.z += fold;',
  '  p.y += sin(uv.x * 5.0 + uTime * 0.12) * 0.09;',
  '  p.x += cos(uv.y * 5.8 - uTime * 0.10) * 0.045;',
  '  vHeight = fold;',
  '  vec4 worldPosition = modelMatrix * vec4(p, 1.0);',
  '  vWorld = worldPosition.xyz;',
  '  gl_Position = projectionMatrix * viewMatrix * worldPosition;',
  '}'
].join('\n');

const fragmentShader = [
  'varying vec2 vUv;',
  'varying float vHeight;',
  'varying vec3 vWorld;',
  'void main() {',
  '  vec3 viewDirection = normalize(cameraPosition - vWorld);',
  '  vec3 normal = normalize(cross(dFdx(vWorld), dFdy(vWorld)));',
  '  if (!gl_FrontFacing) normal *= -1.0;',
  '  float facing = abs(dot(normal, viewDirection));',
  '  float fresnel = pow(1.0 - facing, 2.35);',
  '  float foldLight = smoothstep(-0.17, 0.24, vHeight);',
  '  float thread = pow(1.0 - abs(sin(vUv.x * 138.0 + vHeight * 26.0)), 15.0);',
  '  float reflection = pow(max(dot(reflect(normalize(vec3(-0.25, 0.4, 0.88)), normal), viewDirection), 0.0), 16.0);',
  '  float sheen = clamp(fresnel * 0.42 + reflection * 0.38 + foldLight * 0.30 + thread * 0.12, 0.0, 1.0);',
  '  vec3 shadowGold = vec3(0.105, 0.078, 0.040);',
  '  vec3 bronze = vec3(0.34, 0.245, 0.125);',
  '  vec3 champagne = vec3(0.72, 0.57, 0.34);',
  '  vec3 silkLight = vec3(0.88, 0.77, 0.57);',
  '  vec3 colour = mix(shadowGold, bronze, smoothstep(0.10, 0.83, sheen));',
  '  colour = mix(colour, champagne, smoothstep(0.34, 0.91, sheen) * 0.74);',
  '  colour = mix(colour, silkLight, pow(sheen, 5.0) * 0.50);',
  '  colour += vec3(0.16, 0.12, 0.065) * thread * 0.48;',
  '  float edge = smoothstep(0.0, 0.16, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));',
  '  float alpha = (0.62 + sheen * 0.32) * edge;',
  '  gl_FragColor = vec4(colour, alpha);',
  '  #include <tonemapping_fragment>',
  '  #include <colorspace_fragment>',
  '}'
].join('\n');

export default function SilkScene() {
  const host = useRef(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 1, .1, 40);
    camera.position.set(0, .05, 5.8);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true
      });
    } catch {
      root.classList.add('silk-scene-fallback');
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(root.clientWidth || 1, root.clientHeight || 1, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    root.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(6.4, 4.45, 150, 112);
    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(.5, .5) },
      uSpeed: { value: 0 }
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const silk = new THREE.Mesh(geometry, material);
    silk.rotation.set(-.20, -.14, -.06);
    silk.position.set(.05, -.03, 0);
    scene.add(silk);

    scene.add(new THREE.AmbientLight(0xffffff, .5));
    const goldLight = new THREE.PointLight(0xd4b176, 5, 14);
    goldLight.position.set(2.8, 2.2, 3.2);
    scene.add(goldLight);
    const softLight = new THREE.PointLight(0xf0dfbe, 2.6, 12);
    softLight.position.set(-3, -1.8, 2.4);
    scene.add(softLight);

    let pointerX = .5;
    let pointerY = .5;
    let targetSpeed = 0;
    let previousPointerX = .5;
    let previousPointerY = .5;
    let previousPointerAt = 0;
    let elapsed = 0;
    let previousFrameAt = 0;
    let frame = 0;
    let inView = false;
    let disposed = false;

    const resize = () => {
      if (disposed) return;
      const width = Math.max(1, root.clientWidth);
      const height = Math.max(1, root.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const onPointerMove = event => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width, 0, 1);
      pointerY = THREE.MathUtils.clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1);
      const now = performance.now();
      if (previousPointerAt) {
        const distance = Math.hypot(pointerX - previousPointerX, pointerY - previousPointerY);
        const seconds = Math.max((now - previousPointerAt) / 1000, .016);
        targetSpeed = THREE.MathUtils.clamp(distance / seconds * .12, 0, 1);
      }
      previousPointerX = pointerX;
      previousPointerY = pointerY;
      previousPointerAt = now;
    };

    const renderFrame = now => {
      if (disposed || !inView || document.visibilityState === 'hidden') {
        frame = 0;
        return;
      }
      const delta = previousFrameAt ? Math.min((now - previousFrameAt) / 1000, .05) : 0;
      previousFrameAt = now;
      elapsed += delta;
      uniforms.uTime.value = reduced ? 0 : elapsed;
      uniforms.uPointer.value.x += (pointerX - uniforms.uPointer.value.x) * .055;
      uniforms.uPointer.value.y += (pointerY - uniforms.uPointer.value.y) * .055;
      uniforms.uSpeed.value += (targetSpeed - uniforms.uSpeed.value) * .12;
      targetSpeed *= .91;
      silk.rotation.z = reduced ? 0 : Math.sin(elapsed * .11) * .035;
      renderer.render(scene, camera);
      if (!reduced) frame = requestAnimationFrame(renderFrame);
      else frame = 0;
    };

    const updateActivity = () => {
      const shouldRun = inView && document.visibilityState !== 'hidden' && !disposed;
      if (shouldRun && frame === 0) {
        previousFrameAt = 0;
        if (reduced) renderFrame(performance.now());
        else frame = requestAnimationFrame(renderFrame);
      } else if (!shouldRun && frame !== 0) {
        cancelAnimationFrame(frame);
        frame = 0;
        previousFrameAt = 0;
      }
    };

    const visibilityObserver = new IntersectionObserver(entries => {
      inView = Boolean(entries[0]?.isIntersecting);
      updateActivity();
    }, { root: null, rootMargin: '120px 0px', threshold: 0.01 });
    const resizeObserver = new ResizeObserver(resize);

    visibilityObserver.observe(root);
    resizeObserver.observe(root);
    document.addEventListener('visibilitychange', updateActivity);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    resize();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', updateActivity);
      window.removeEventListener('pointermove', onPointerMove);
      geometry.dispose();
      material.dispose();
      scene.clear();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="silk-scene" ref={host} role="img" aria-label="Champagne gold silk surface with soft moving folds"/>;
}
