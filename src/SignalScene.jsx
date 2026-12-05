import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SignalScene() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
    camera.position.set(0, 0, 7.8);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      root.classList.add('scene-fallback');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    root.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.12, .34, 220, 36, 2, 3),
      new THREE.MeshPhysicalMaterial({ color: 0x7770ff, metalness: .66, roughness: .16, clearcoat: 1, clearcoatRoughness: .08 })
    );
    sculpture.add(knot);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(.72, 2),
      new THREE.MeshPhysicalMaterial({ color: 0xc9ff48, metalness: .48, roughness: .22, clearcoat: 1, emissive: 0x263b0b, emissiveIntensity: .16 })
    );
    sculpture.add(inner);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.64, 2),
      new THREE.MeshBasicMaterial({ color: 0xe4e4ff, wireframe: true, transparent: true, opacity: .1 })
    );
    sculpture.add(shell);

    const rings = [];
    [2.05, 2.35, 2.62].forEach((radius, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, i === 1 ? .012 : .006, 8, 190),
        new THREE.MeshBasicMaterial({ color: [0xc9ff48, 0xff6e9b, 0xaaa5ff][i], transparent: true, opacity: .68 - i * .12 })
      );
      ring.rotation.set(.7 + i * .47, .3 + i * .42, i * .5);
      sculpture.add(ring);
      rings.push(ring);
    });

    const orbitDots = new THREE.Group();
    for (let i = 0; i < 7; i++) {
      const dot = new THREE.Mesh(new THREE.OctahedronGeometry(.045 + (i % 3) * .018), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xc9ff48 : 0xff6e9b }));
      const a = i / 7 * Math.PI * 2;
      dot.position.set(Math.cos(a) * 2.75, Math.sin(a * 1.8) * .85, Math.sin(a) * 1.4);
      orbitDots.add(dot);
    }
    sculpture.add(orbitDots);

    const starCount = window.innerWidth < 700 ? 260 : 620;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - .5) * 8;
      starPositions[i * 3 + 1] = (Math.random() - .5) * 8;
      starPositions[i * 3 + 2] = (Math.random() - .5) * 4;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xc4c1ff, size: .012, transparent: true, opacity: .65 }));
    scene.add(stars);

    scene.add(new THREE.AmbientLight(0xffffff, 1.25));
    const key = new THREE.PointLight(0xe4deff, 85, 18); key.position.set(3, 4, 5); scene.add(key);
    const fill = new THREE.PointLight(0xc9ff48, 48, 18); fill.position.set(-4, -2, 3); scene.add(fill);
    const rim = new THREE.PointLight(0xff6e9b, 38, 16); rim.position.set(1, -4, -4); scene.add(rim);

    let px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    const onMove = e => { tx = (e.clientX / window.innerWidth - .5) * .8; ty = (e.clientY / window.innerHeight - .5) * .6; };
    const resize = () => {
      const w = root.clientWidth || 1, h = root.clientHeight || 1;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const observer = new ResizeObserver(resize); observer.observe(root); resize();
    const clock = new THREE.Clock();
    const draw = () => {
      const t = clock.getElapsedTime();
      px += (tx - px) * .035; py += (ty - py) * .035;
      sculpture.rotation.y = px + (reduced ? 0 : t * .115);
      sculpture.rotation.x = -py + Math.sin(t * .33) * .07;
      knot.rotation.x = t * .12; knot.rotation.z = Math.sin(t * .2) * .1;
      inner.rotation.y = -t * .25; shell.rotation.y = -t * .035;
      rings.forEach((r, i) => { if (!reduced) r.rotation.z += .00045 * (i + 1); });
      orbitDots.rotation.y = t * .18;
      stars.rotation.y = px * .05;
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf); observer.disconnect(); window.removeEventListener('pointermove', onMove);
      scene.traverse(obj => {
        obj.geometry?.dispose();
        if (obj.material) Array.isArray(obj.material) ? obj.material.forEach(m => m.dispose()) : obj.material.dispose();
      });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div className="signal-scene" ref={host} aria-label="Interactive 3D generative sculpture" role="img"/>;
}
