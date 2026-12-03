"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = {
  /** Element the arm's carriage should stay to the right of on wide screens (the headline). */
  avoidSelector?: string;
};

/**
 * Ceiling-mounted robot arm on a sliding rail carriage. The gripper reaches toward the mouse
 * (desktop) and runs a slow idle motion otherwise. Built from primitives, no model files.
 */
export default function RobotArmScene({ avoidSelector }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = mountRef.current;
    if (!stage) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero text stands on its own
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    // ---------- lights (physically based: legacy intensities x PI) ----------
    const PI = Math.PI;
    scene.add(new THREE.HemisphereLight(0xfff6ec, 0xd9c7b4, 0.75 * PI));
    const key = new THREE.DirectionalLight(0xffffff, 0.85 * PI);
    key.position.set(4, 6, 8);
    scene.add(key);
    const shadowLight = new THREE.DirectionalLight(0xffffff, 0.55 * PI);
    shadowLight.position.set(1, 2.2, 10);
    shadowLight.castShadow = true;
    shadowLight.shadow.mapSize.set(2048, 2048);
    Object.assign(shadowLight.shadow.camera, { left: -15, right: 15, top: 4, bottom: -10 });
    shadowLight.shadow.bias = -0.0004;
    shadowLight.shadow.radius = 4;
    scene.add(shadowLight);
    const rim = new THREE.DirectionalLight(0xffd2b0, 0.7 * PI);
    rim.position.set(-6, -2, -5);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 0.35 * PI, 0, 0);
    fill.position.set(-4, -3, 6);
    scene.add(fill);

    const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ opacity: 0.07 }));
    wall.position.set(0, -4, -1.6);
    wall.receiveShadow = true;
    scene.add(wall);

    // ---------- materials ----------
    const M = {
      orange: new THREE.MeshPhysicalMaterial({ color: 0xee6a1f, roughness: 0.38, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
      white: new THREE.MeshPhysicalMaterial({ color: 0xf1ede7, roughness: 0.45, metalness: 0.02, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
      grey: new THREE.MeshStandardMaterial({ color: 0xb9b2a9, roughness: 0.35, metalness: 0.55 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x2b2826, roughness: 0.65, metalness: 0.15 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xd8d4ce, roughness: 0.22, metalness: 0.9 }),
      red: new THREE.MeshStandardMaterial({ color: 0xc9382a, roughness: 0.4, emissive: 0x5a0d05, emissiveIntensity: 0.6 }),
    };

    function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, parent?: THREE.Object3D) {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      parent?.add(m);
      return m;
    }
    function zCylinder(r: number, len: number, mat: THREE.Material, parent: THREE.Object3D) {
      const m = mesh(new THREE.CylinderGeometry(r, r, len, 48), mat, parent);
      m.rotation.x = Math.PI / 2;
      return m;
    }
    function boltRing(parent: THREE.Object3D, radius: number, count: number, z: number) {
      const geo = new THREE.CylinderGeometry(0.035, 0.035, 0.03, 10);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const b = mesh(geo, M.steel, parent);
        b.rotation.x = Math.PI / 2;
        b.position.set(Math.cos(a) * radius, Math.sin(a) * radius, z);
      }
    }
    function jointHousing(parent: THREE.Object3D, r: number, depth: number, capMat: THREE.Material) {
      const g = new THREE.Group();
      parent.add(g);
      zCylinder(r, depth, M.white, g);
      zCylinder(r * 0.78, depth + 0.08, capMat, g);
      zCylinder(r * 0.36, depth + 0.14, M.steel, g);
      boltRing(g, r * 0.58, 8, depth / 2 + 0.05);
      boltRing(g, r * 0.58, 8, -depth / 2 - 0.05);
      return g;
    }
    // tapered link with rounded ends, extruded along Z, hanging along -Y
    function linkGeometry(len: number, r0: number, r1: number, depth: number) {
      const s = new THREE.Shape();
      const steps = 24;
      s.moveTo(r0, 0);
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI;
        s.lineTo(Math.cos(a) * r0, Math.sin(a) * r0);
      }
      s.lineTo(-r1, -len);
      for (let i = 0; i <= steps; i++) {
        const a = Math.PI + (i / steps) * Math.PI;
        s.lineTo(Math.cos(a) * r1, -len + Math.sin(a) * r1);
      }
      s.lineTo(r0, 0);
      const bevel = Math.min(r0, r1) * 0.35;
      const geo = new THREE.ExtrudeGeometry(s, {
        depth: depth - bevel * 2,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.8,
        bevelSegments: 6,
        curveSegments: 24,
      });
      geo.translate(0, 0, -(depth - bevel * 2) / 2);
      geo.computeVertexNormals();
      return geo;
    }
    function cable(parent: THREE.Object3D, points: [number, number, number][], radius = 0.05) {
      const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
      return mesh(new THREE.TubeGeometry(curve, 48, radius, 10, false), M.dark, parent);
    }

    // ---------- the arm ----------
    const L1 = 2.25, L2 = 1.95, GRIP = 1.05;
    const arm = new THREE.Group();
    scene.add(arm);

    const rail = mesh(new THREE.BoxGeometry(40, 0.28, 1.2), M.white, scene);
    rail.position.set(0, 0.32, 0);
    const railStripe = mesh(new THREE.BoxGeometry(40, 0.05, 1.22), M.orange, scene);
    railStripe.position.set(0, 0.17, 0);

    const mount = new THREE.Group();
    arm.add(mount);
    {
      const car = mesh(new THREE.BoxGeometry(1.9, 0.36, 1.4), M.grey, mount);
      car.position.y = 0.32;
      for (const sx of [-1, 1]) {
        const capEnd = mesh(new THREE.BoxGeometry(0.12, 0.4, 1.46), M.dark, mount);
        capEnd.position.set(sx * 0.98, 0.32, 0);
      }
      const tag = mesh(new THREE.BoxGeometry(0.7, 0.16, 0.02), M.orange, mount);
      tag.position.set(0, 0.34, 0.71);
      mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.14, 64), M.grey, mount).position.y = 0.11;
      mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.12, 64), M.white, mount).position.y = -0.01;
      const g = new THREE.CylinderGeometry(0.04, 0.04, 0.05, 10);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        mesh(g, M.steel, mount).position.set(Math.cos(a) * 0.88, 0.04, Math.sin(a) * 0.88);
      }
    }

    const yaw = new THREE.Group();
    arm.add(yaw);
    yaw.position.y = -0.07;
    {
      mesh(new THREE.CylinderGeometry(0.66, 0.74, 0.62, 64), M.white, yaw).position.y = -0.31;
      mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 64), M.orange, yaw).position.y = -0.06;
      const cheekGeo = linkGeometry(0.55, 0.42, 0.5, 0.16);
      for (const z of [-0.36, 0.36]) mesh(cheekGeo, M.white, yaw).position.set(0, -0.5, z);
      mesh(new THREE.SphereGeometry(0.05, 16, 12), M.red, yaw).position.set(0.5, -0.28, 0.48);
    }

    const SHOULDER_Y = -1.05;
    const shoulder = new THREE.Group();
    yaw.add(shoulder);
    shoulder.position.y = SHOULDER_Y;
    jointHousing(shoulder, 0.48, 0.56, M.orange);

    const upper = new THREE.Group();
    shoulder.add(upper);
    mesh(linkGeometry(L1, 0.42, 0.33, 0.46), M.orange, upper);
    mesh(linkGeometry(L1 * 0.62, 0.17, 0.14, 0.5), M.white, upper).position.y = -L1 * 0.19;
    cable(upper, [[-0.42, -0.2, 0.18], [-0.52, -0.8, 0.2], [-0.47, -1.5, 0.2], [-0.36, -2.1, 0.18]]);

    const elbow = new THREE.Group();
    upper.add(elbow);
    elbow.position.y = -L1;
    jointHousing(elbow, 0.38, 0.6, M.white);

    const fore = new THREE.Group();
    elbow.add(fore);
    mesh(linkGeometry(L2, 0.32, 0.24, 0.38), M.white, fore);
    {
      const cuff = mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.32, 40), M.orange, fore);
      cuff.position.y = -L2 * 0.62;
      cuff.scale.set(1.15, 1, 0.8);
      cable(fore, [[0.32, -0.15, -0.14], [0.38, -0.7, -0.15], [0.3, -1.4, -0.15], [0.22, -1.8, -0.12]], 0.04);
    }

    const wrist = new THREE.Group();
    fore.add(wrist);
    wrist.position.y = -L2;
    jointHousing(wrist, 0.27, 0.46, M.orange);
    const roll = new THREE.Group();
    wrist.add(roll);
    mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.22, 40), M.white, roll).position.y = -0.3;
    mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 40), M.dark, roll).position.y = -0.43;
    mesh(new THREE.BoxGeometry(0.62, 0.26, 0.34), M.grey, roll).position.y = -0.58;
    mesh(new THREE.BoxGeometry(0.66, 0.06, 0.36), M.orange, roll).position.y = -0.46;
    const fingers: { group: THREE.Group; side: number }[] = [];
    for (const side of [-1, 1]) {
      const f = new THREE.Group();
      roll.add(f);
      mesh(new THREE.BoxGeometry(0.11, 0.22, 0.22), M.steel, f).position.y = -0.8;
      const tip = mesh(new THREE.BoxGeometry(0.08, 0.26, 0.18), M.dark, f);
      tip.position.set(-side * 0.02, -1.0, 0);
      tip.rotation.z = side * 0.12;
      fingers.push({ group: f, side });
    }

    // ---------- layout ----------
    let armX = 0, railMin = 0, railMax = 0, placed = false, isNarrow = false;
    function resize() {
      const w = stage!.clientWidth, h = stage!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      isNarrow = w < 720;
      camera.fov = isNarrow ? 50 : 32;
      if (isNarrow) {
        camera.position.set(0, -4.6, 12.5);
        camera.lookAt(0, -4.8, 0);
      } else {
        camera.position.set(0, -2.7, 13);
        camera.lookAt(0, -2.9, 0);
      }
      camera.updateProjectionMatrix();
      const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
      const avoid = avoidSelector ? document.querySelector(avoidSelector) : null;
      if (isNarrow || !avoid) {
        railMin = -halfW + 1.1;
        railMax = halfW - 1.1;
      } else {
        const sr = stage!.getBoundingClientRect();
        const textRight = avoid.getBoundingClientRect().right - sr.left;
        railMin = (textRight / w * 2 - 1) * halfW + 1.4;
        railMax = halfW - 1.3;
        if (railMin > railMax) railMin = railMax;
      }
      if (!placed) {
        armX = (railMin + railMax) / 2;
        placed = true;
      }
      armX = THREE.MathUtils.clamp(armX, railMin, railMax);
      arm.position.x = armX;
    }
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    resize();

    // ---------- input (fine pointers only, so touch scrolling is untouched) ----------
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const TARGET_PLANE_Z = 1.4;
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -TARGET_PLANE_Z);
    const pointerWorld = new THREE.Vector3();
    let lastPointer = -1e9, grip = false, pointerActive = false;

    function onMove(e: PointerEvent) {
      const r = renderer.domElement.getBoundingClientRect();
      if (e.clientY > r.bottom) { pointerActive = false; return; }
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(plane, pointerWorld)) {
        lastPointer = performance.now();
        pointerActive = true;
      }
    }
    const onDown = (e: PointerEvent) => { onMove(e); if (pointerActive) grip = true; };
    const onUp = () => { grip = false; };
    const onLeave = () => { pointerActive = false; };
    if (finePointer) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    // ---------- IK ----------
    const goal = { yaw: -Math.PI / 2, sh: 0.3, el: -0.6, wr: 0.2, roll: 0, open: 1 };
    const cur = { ...goal };
    const clamp = THREE.MathUtils.clamp;

    function solve(t: THREE.Vector3) {
      const px = t.x - armX, py = t.y, pz = t.z;
      const r = Math.max(Math.hypot(px, pz), 0.35);
      goal.yaw = Math.atan2(-pz, px);
      const yShoulder = yaw.position.y + SHOULDER_Y;
      const u = r;
      const v = clamp(py - yShoulder, -(L1 + L2 + GRIP) + 0.25, -1.4);
      const dirA = Math.atan2(u, -v) * 0.55;
      let wu = u - Math.sin(dirA) * GRIP, wv = v + Math.cos(dirA) * GRIP;
      let D = Math.hypot(wu, wv);
      const maxD = L1 + L2 - 0.05, minD = 2.05;
      if (D > maxD) { wu *= maxD / D; wv *= maxD / D; D = maxD; }
      if (D < minD) { wu *= minD / D; wv *= minD / D; D = minD; }
      const cosE = (D * D - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      const e = -Math.acos(clamp(cosE, -1, 1));
      const beta = Math.atan2(wu, -wv);
      const sh = beta - Math.atan2(L2 * Math.sin(e), L1 + L2 * Math.cos(e));
      goal.sh = clamp(sh, -1.3, 1.3);
      goal.el = clamp(e, -2.1, -0.2);
      const foreAbs = clamp(goal.sh + goal.el, -1.75, 1.75);
      goal.el = foreAbs - goal.sh;
      goal.wr = clamp(dirA - foreAbs, -1.4, 1.4);
    }

    // ---------- animation ----------
    const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
    const target = new THREE.Vector3();
    const smoothTarget = new THREE.Vector3(armX + 0.5, -3.6, TARGET_PLANE_Z);
    let raf = 0, last = performance.now(), elapsed = 0, visible = true;

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      elapsed += dt;
      const t = elapsed;
      const idle = !pointerActive || performance.now() - lastPointer > 2500;

      if (idle) {
        const mid = (railMin + railMax) / 2, half = (railMax - railMin) / 2 + 1.2;
        if (reduceMotion) target.set(mid + 1.2, -3.9, TARGET_PLANE_Z);
        else
          target.set(
            mid + half * (Math.sin(t * 0.23) * 0.8 + Math.sin(t * 0.61) * 0.2),
            (isNarrow ? -2.5 : -3.7) + Math.sin(t * 0.52) * (isNarrow ? 0.35 : 0.9),
            TARGET_PLANE_Z,
          );
      } else target.copy(pointerWorld);

      smoothTarget.x = damp(smoothTarget.x, target.x, 3.5, dt);
      smoothTarget.y = damp(smoothTarget.y, target.y, 3.5, dt);
      smoothTarget.z = target.z;
      armX = damp(armX, clamp(smoothTarget.x, railMin, railMax), 1.6, dt);
      arm.position.x = armX;
      solve(smoothTarget);

      let dy = goal.yaw - cur.yaw;
      while (dy > Math.PI) dy -= 2 * Math.PI;
      while (dy < -Math.PI) dy += 2 * Math.PI;
      cur.yaw += dy * (1 - Math.exp(-4 * dt));
      cur.sh = damp(cur.sh, goal.sh, 6, dt);
      cur.el = damp(cur.el, goal.el, 7, dt);
      cur.wr = damp(cur.wr, goal.wr, 9, dt);
      goal.roll = idle && !reduceMotion ? Math.sin(t * 0.4) * 0.6 : cur.yaw + Math.PI / 2;
      cur.roll = damp(cur.roll, goal.roll, 3, dt);
      goal.open = grip ? 0 : 1;
      if (idle && !reduceMotion) goal.open = Math.sin(t * 0.9) > 0.6 ? 0.1 : 1;
      cur.open = damp(cur.open, goal.open, 10, dt);

      yaw.rotation.y = cur.yaw;
      upper.rotation.z = cur.sh;
      fore.rotation.z = cur.el;
      wrist.rotation.z = cur.wr;
      roll.rotation.y = cur.roll;
      for (const f of fingers) f.group.position.x = f.side * (0.09 + 0.17 * cur.open);

      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(frame);

    // pause when the hero is off screen
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      if (finePointer) {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [avoidSelector]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
