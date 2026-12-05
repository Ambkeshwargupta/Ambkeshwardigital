import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = [
  'uniform float uTime;',
  'uniform vec2 uPointer;',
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
  '  fold += sin((uv.x * 4.2 - uv.y * 3.0) + uTime * 0.28) * cursor * 0.13;',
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
    if (!root || window.matchMedia('(max-width: 760px)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 1, .1, 40);
    camera.position.set(0, .05, 5.8);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      root.classList.add('silk-scene-fallback');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setSize(root.clientWidth || 1, root.clientHeight || 1, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    root.appendChild(renderer.domElement);
    const geometry = new THREE.PlaneGeometry(6.4, 4.45, 190, 145);
    const uniforms = { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2(.5, .5) } };
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, side: THREE.DoubleSide, depthWrite: false });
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
    let tx=.5, ty=.5, raf=0;
    const move=e=>{
      const rect=root.getBoundingClientRect();
      tx=THREE.MathUtils.clamp((e.clientX-rect.left)/rect.width,0,1);
      ty=THREE.MathUtils.clamp(1-(e.clientY-rect.top)/rect.height,0,1);
    };
    const resize=()=>{
      const w=root.clientWidth||1,h=root.clientHeight||1;
      camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    const observer=new ResizeObserver(resize);
    observer.observe(root);
    window.addEventListener('pointermove',move,{passive:true});
    const clock=new THREE.Clock();
    const render=()=>{
      const elapsed=clock.getElapsedTime();
      uniforms.uTime.value=reduced?0:elapsed;
      uniforms.uPointer.value.x+=(tx-uniforms.uPointer.value.x)*.035;
      uniforms.uPointer.value.y+=(ty-uniforms.uPointer.value.y)*.035;
      silk.rotation.z=Math.sin(elapsed*.11)*.035;
      renderer.render(scene,camera);
      if(!reduced)raf=requestAnimationFrame(render);
    };
    render();
    return ()=>{
      cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('pointermove',move);
      geometry.dispose();material.dispose();renderer.dispose();renderer.domElement.remove();
    };
  },[]);
  return <div className="silk-scene" ref={host} role="img" aria-label="Liquid silk surface in champagne gold, reacting to pointer movement"/>;
}
