import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** One persistent WebGL scene. Scroll drives the camera through a mutable ref: zero React re-renders. */
export const AICoreCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' }); }
    catch { canvas.style.display = 'none'; return; } // no WebGL: CSS hero still works
    const mobile = matchMedia('(max-width: 768px)').matches;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    const root = new THREE.Group(); scene.add(root);
    const violet = new THREE.Color('#7c3aed'), cyan = new THREE.Color('#22d3ee');
    const add = (c: THREE.Color | string, o: number, wire = true) => new THREE.MeshBasicMaterial({ color: c, wireframe: wire, transparent: true, opacity: o });

    const wireMat = add(violet, 0.5);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 2), wireMat);
    const core2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), add(cyan, 0.75));
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), add('#ffffff', 0.95, false));
    root.add(core, core2, heart);

    const N = mobile ? 9 : 16;
    const dirs = Array.from({ length: N }, (_, i) => { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); });
    const nodeGeo = new THREE.OctahedronGeometry(0.16), nodeMat = add(cyan, 0.95, false);
    const nodes = dirs.map(() => { const m = new THREE.Mesh(nodeGeo, nodeMat); root.add(m); return m; });
    const spokes = new Float32Array(N * 6), cross = new Float32Array(N * 6);
    const mkLines = (arr: Float32Array, o: number) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: violet, transparent: true, opacity: o })); root.add(l); return l; };
    const spokeL = mkLines(spokes, 0.5), crossL = mkLines(cross, 0.18);

    const M = N * 2, pulsePos = new Float32Array(M * 3), pulseT = Array.from({ length: M }, () => Math.random());
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pulsePos, 3));
    const pulseMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.11, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    root.add(new THREE.Points(pg, pulseMat));

    const S = mobile ? 500 : 1400, sp = new Float32Array(S * 3);
    for (let i = 0; i < S; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(18 + Math.random() * 40); sp.set([v.x, v.y, v.z], i * 3); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const starMat = new THREE.PointsMaterial({ color: '#a5b4fc', size: 0.07, transparent: true, opacity: 0.55, depthWrite: false });
    scene.add(new THREE.Points(sg, starMat));
    let light = false;
    const applyTheme = () => {
      light = document.documentElement.classList.contains('light');
      violet.set(light ? '#4338ca' : '#7c3aed'); cyan.set(light ? '#0e7490' : '#22d3ee');
      (heart.material as THREE.MeshBasicMaterial).color.set(light ? '#312e81' : '#ffffff');
      (core2.material as THREE.MeshBasicMaterial).color.copy(cyan);
      pulseMat.color.set(light ? '#0f172a' : '#ffffff'); pulseMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending; pulseMat.needsUpdate = true;
      starMat.color.set(light ? '#64748b' : '#a5b4fc');
      (spokeL.material as THREE.LineBasicMaterial).color.copy(violet); (crossL.material as THREE.LineBasicMaterial).color.copy(violet);
    };
    applyTheme();

    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    resize(); addEventListener('resize', resize);
    const m = { x: 0, y: 0 }, mv = (e: MouseEvent) => { m.x = e.clientX / innerWidth - 0.5; m.y = e.clientY / innerHeight - 0.5; };
    if (!mobile) addEventListener('mousemove', mv);

    let p = 0, raf = 0, last = performance.now(), t = 0;
    const tmp = new THREE.Vector3(), ease = (x: number) => x * x * (3 - 2 * x);
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.documentElement.classList.contains('light') !== light) applyTheme();
      if (document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05) * (reduce ? 0.15 : 1); last = now; t += dt;
      const max = document.documentElement.scrollHeight - innerHeight;
      p += ((max > 0 ? scrollY / max : 0) - p) * 0.06;
      const e = ease(Math.min(p, 1)), R = 4.3 + e * 3.2;
      core.rotation.y = t * 0.15; core.rotation.x = t * 0.06; core2.rotation.y = -t * 0.28; core2.rotation.z = t * 0.1;
      heart.scale.setScalar(1 + Math.sin(t * 2.2) * 0.12);
      wireMat.color.copy(violet).lerp(cyan, e); nodeMat.color.copy(cyan).lerp(violet, e * 0.6);
      dirs.forEach((d, i) => {
        tmp.copy(d).multiplyScalar(R * (1 + Math.sin(t * 0.8 + i) * 0.04)); nodes[i].position.copy(tmp); nodes[i].rotation.y = t + i;
        spokes.set([0, 0, 0, tmp.x, tmp.y, tmp.z], i * 6);
        const o = dirs[(i + 5) % N].clone().multiplyScalar(R); cross.set([tmp.x, tmp.y, tmp.z, o.x, o.y, o.z], i * 6);
      });
      spokeL.geometry.attributes.position.needsUpdate = true; crossL.geometry.attributes.position.needsUpdate = true;
      pulseT.forEach((v, i) => { const k = (pulseT[i] = (v + dt * (0.25 + (i % 5) * 0.06)) % 1), d = dirs[i % N], s = i % 2 ? k : 1 - k; pulsePos.set([d.x * R * s, d.y * R * s, d.z * R * s], i * 3); });
      pg.attributes.position.needsUpdate = true;
      root.position.x = mobile ? 0 : Math.min(5.4, cam.aspect * 3) * (1 - e * 0.9); root.position.y = mobile ? 1.4 * (1 - e) : 0;
      const ang = e * Math.PI * 1.3 + m.x * 0.5, dist = 11 - 6.2 * e;
      cam.position.set(Math.sin(ang) * dist, 1.2 + Math.sin(e * Math.PI) * 2.4 - m.y * 1.2, Math.cos(ang) * dist);
      cam.lookAt(0, 0, 0);
      canvas.style.opacity = String(Math.max(0.3, 1 - (scrollY / innerHeight) * 0.55));
      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', mv); scene.traverse((o: any) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />;
};
