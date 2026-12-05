import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SignalScene() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
    camera.position.set(0, 0, 8);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x000000, 0);
    root.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.12, 4),
      new THREE.MeshPhysicalMaterial({ color: 0xc7e96a, metalness: .58, roughness: .19, clearcoat: 1, clearcoatRoughness: .12, wireframe: false })
    );
    group.add(core);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.19, 2),
      new THREE.MeshBasicMaterial({ color: 0xe9ffad, wireframe: true, transparent: true, opacity: .18 })
    );
    group.add(wire);

    const rings = [];
    [1.65, 1.92, 2.22].forEach((radius, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, i === 0 ? .009 : .005, 8, 180),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0xd9ef83 : 0x71864b, transparent: true, opacity: .72 - i * .13 })
      );
      ring.rotation.set(.8 + i * .35, .4 + i * .5, i * .25);
      group.add(ring); rings.push(ring);
    });
    const starGeo = new THREE.BufferGeometry();
    const count = window.innerWidth < 700 ? 500 : 1050;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i*3] = (Math.random() - .5) * 9;
      positions[i*3+1] = (Math.random() - .5) * 9;
      positions[i*3+2] = (Math.random() - .5) * 4;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x596b3b, size: .012, transparent: true, opacity: .7 }));
    scene.add(stars);
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const key = new THREE.PointLight(0xf0ffb8, 65, 20); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0x7b9a50, 45, 20); rim.position.set(-4, -2, -3); scene.add(rim);

    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0, raf = 0;
    const move = e => { targetX = (e.clientX / window.innerWidth - .5) * .65; targetY = (e.clientY / window.innerHeight - .5) * .45; };
    const resize = () => {
      const w = root.clientWidth || 1, h = root.clientHeight || 1;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    };
    window.addEventListener('pointermove', move, { passive: true });
    const observer = new ResizeObserver(resize); observer.observe(root); resize();
    const clock = new THREE.Clock();
    const render = () => {
      const t = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * .035; pointerY += (targetY - pointerY) * .035;
      group.rotation.y = pointerX + (reduced ? 0 : t * .075);
      group.rotation.x = -pointerY + Math.sin(t * .22) * .08;
      core.rotation.y = t * .12; wire.rotation.y = -t * .08;
      rings.forEach((r, i) => { r.rotation.z += reduced ? 0 : .0007 * (i + 1); });
      stars.rotation.y = pointerX * .08;
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(render);
    };
    render();
    return () => {
      cancelAnimationFrame(raf); observer.disconnect(); window.removeEventListener('pointermove', move);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (Array.isArray(o.material)) o.material.forEach(m => m.dispose()); else o.material.dispose(); } });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);
  return <div className="signal-scene" ref={host} aria-label="Interactive abstract 3D signal sculpture" role="img" />;
}