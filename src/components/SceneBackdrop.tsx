/* eslint-disable @typescript-eslint/no-explicit-any -- three.js is loaded from a CDN at runtime, so it has no static types here. */
import { useEffect, useRef } from "react";

import { sceneState } from "@/lib/scene-state";

type Pose = { x: number; y: number; s: number; sp: number; o: number };

// Where the 3D object sits, how big it is, how far its rings spread and how visible it is,
// for each page section (matched by the section's data-s attribute).
const POSES: Record<string, Pose> = {
  hero: { x: 0, y: 0.1, s: 0.82, sp: 1, o: 1 },
  stats: { x: 0.4, y: 0, s: 0.7, sp: 1.3, o: 0.18 },
  services: { x: 0.42, y: 0.1, s: 0.6, sp: 1.2, o: 0.16 },
  work: { x: -0.42, y: 0, s: 0.6, sp: 0.8, o: 0.16 },
  process: { x: 0, y: -0.25, s: 0.8, sp: 1.4, o: 0.14 },
  pricing: { x: 0, y: 0, s: 2, sp: 2.6, o: 0.12 },
  about: { x: -0.4, y: 0, s: 0.7, sp: 1, o: 0.2 },
  faq: { x: 0.4, y: 0, s: 0.6, sp: 1, o: 0.16 },
  contact: { x: 0, y: 0, s: 1, sp: 0.5, o: 0.3 },
  foot: { x: 0, y: 0.35, s: 0.6, sp: 0.8, o: 0.15 },
};

const THREE_SRC = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

function loadThree(): Promise<any> {
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = THREE_SRC;
    s.async = true;
    s.onload = () => (w.THREE ? resolve(w.THREE) : reject(new Error("three missing")));
    s.onerror = () => reject(new Error("three failed to load"));
    document.head.appendChild(s);
  });
}

export function SceneBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let raf = 0;
    let disposed = false;
    let cleanup = () => {};

    loadThree()
      .then((T: any) => {
        if (disposed) return;
        const small = window.innerWidth <= 720;
        const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
        R.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        R.outputEncoding = T.sRGBEncoding;
        R.toneMapping = T.ACESFilmicToneMapping;
        R.toneMappingExposure = 1.1;
        const S = new T.Scene();
        const C = new T.PerspectiveCamera(35, 1, 0.1, 100);
        C.position.set(0, 0, 10);

        // Soft studio environment for reflections.
        const es = new T.Scene();
        es.background = new T.Color(0x030303);
        const panel = (w: number, h: number, x: number, y: number, z: number, c: number[]) => {
          const m = new T.Mesh(
            new T.PlaneGeometry(w, h),
            new T.MeshBasicMaterial({ color: new T.Color(c[0], c[1], c[2]), side: T.DoubleSide }),
          );
          m.position.set(x, y, z);
          m.lookAt(0, 0, 0);
          es.add(m);
        };
        panel(8, 1.4, 0, 6, 1, [1.4, 1.3, 2]);
        panel(1.6, 7, -7, 0, 2, [1.2, 0.9, 3.2]);
        panel(1.2, 6, 7, 1, -3, [0.8, 1.2, 3]);
        panel(10, 10, 0, -7, 0, [0.08, 0.06, 0.2]);
        panel(3, 3, 0, 0, -8, [1.6, 0.8, 2.6]);
        const pmrem = new T.PMREMGenerator(R);
        S.environment = pmrem.fromScene(es, 0.03).texture;

        const G = new T.Group();
        S.add(G);
        const chrome = new T.MeshStandardMaterial({
          color: 0xe9e6e0,
          metalness: 1,
          roughness: 0.12,
        });
        const rings = [
          [2.25, 0.03],
          [2.7, 0.012],
        ].map(([r, t], i) => {
          const m = new T.Mesh(new T.TorusGeometry(r, t, 32, 260), chrome);
          m.rotation.set(Math.PI / 2.3 + i * 0.4, i * 0.5, 0.3);
          G.add(m);
          return m;
        });

        // Morphing blob.
        const bg = new T.SphereGeometry(1.25, small ? 80 : 160, small ? 60 : 120);
        const bp = bg.attributes.position;
        const base = (bp.array as Float32Array).slice();
        G.add(
          new T.Mesh(
            bg,
            new T.MeshPhysicalMaterial({
              color: 0x6d63ff,
              metalness: 0.55,
              roughness: 0.18,
              clearcoat: 0.6,
              clearcoatRoughness: 0.1,
              envMapIntensity: 0.35,
            }),
          ),
        );
        const morph = (t: number) => {
          const a = bp.array as Float32Array;
          for (let i = 0; i < bp.count; i++) {
            const x = base[i * 3]!,
              y = base[i * 3 + 1]!,
              z = base[i * 3 + 2]!;
            const n =
              0.14 *
                Math.sin(x * 2 + t * 0.9) *
                Math.sin(y * 2.3 + t * 0.7) *
                Math.sin(z * 1.9 + t * 0.8) +
              0.045 * Math.sin(x * 3.6 + y * 2.8 + t * 1.3) +
              0.08 * Math.sin(y * 1.5 + t * 0.5);
            const k = 1 + n;
            a[i * 3] = x * k;
            a[i * 3 + 1] = y * k;
            a[i * 3 + 2] = z * k;
          }
          bp.needsUpdate = true;
          bg.computeVertexNormals();
        };
        morph(0);

        const glassM = new T.MeshPhysicalMaterial({
          color: 0x8b7bff,
          metalness: 0.1,
          roughness: 0.05,
          transmission: 0.9,
          thickness: 0.8,
          clearcoat: 1,
          transparent: true,
          opacity: 0.85,
          envMapIntensity: 1.4,
        });
        const orbs = [
          [0.32, 2.25, 0],
          [0.2, 2.7, 2.1],
          [0.14, 2.25, 4],
        ].map(([r, d, ph]) => {
          const m = new T.Mesh(new T.SphereGeometry(r, 48, 32), glassM);
          m.userData = { d, ph };
          G.add(m);
          return m;
        });

        // Star dust.
        const N = small ? 900 : 2200;
        const pos = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) {
          const r = 3.4 + Math.random() * 9,
            th = Math.random() * 6.283,
            ph = Math.acos(2 * Math.random() - 1);
          pos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.6;
          pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
          pos[i * 3 + 2] = r * Math.cos(ph) - 2;
        }
        const pg = new T.BufferGeometry();
        pg.setAttribute("position", new T.BufferAttribute(pos, 3));
        const dust = new T.Points(
          pg,
          new T.PointsMaterial({
            color: 0xc4bcff,
            size: 0.024,
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
          }),
        );
        S.add(dust);

        S.add(new T.AmbientLight(0x6050ff, 0.12));
        (
          [
            [0x8a6bff, 3.2, -4, 2, 4],
            [0x3d6bff, 3.4, 4, -2, 3],
            [0xffffff, 3, 0, 4, -3],
            [0xff7ae0, 1.4, 3, 3, 4],
          ] as const
        ).forEach(([c, i, x, y, z]) => {
          const l = new T.PointLight(c, i, 20, 1.6);
          l.position.set(x, y, z);
          S.add(l);
        });
        const dl = new T.DirectionalLight(0xffffff, 1.2);
        dl.position.set(3, 5, 4);
        S.add(dl);

        const cur: Pose = { ...POSES["hero"]! };
        let mx = 0,
          my = 0,
          tx = 0,
          ty = 0,
          half = 4,
          wide = true,
          phone = false,
          lw = 0,
          lh = 0,
          vel = 0,
          ly = window.scrollY;
        const size = () => {
          const w = window.innerWidth,
            h = window.innerHeight;
          // Phone address bars resize the window while scrolling; don't rebuild the canvas for that.
          if (w <= 720 && w === lw && Math.abs(h - lh) < 160) return;
          lw = w;
          lh = h;
          phone = w <= 720;
          R.setSize(w, h, false);
          C.aspect = w / h;
          C.updateProjectionMatrix();
          half = Math.tan((17.5 * Math.PI) / 180) * 10 * C.aspect;
          wide = w > 900;
        };
        const onMove = (e: PointerEvent) => {
          mx = e.clientX / window.innerWidth - 0.5;
          my = e.clientY / window.innerHeight - 0.5;
        };
        window.addEventListener("resize", size);
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!still) window.addEventListener("pointermove", onMove, { passive: true });
        size();

        const clk = new T.Clock();
        const anchor = document.getElementById("orb");
        const loop = () => {
          // On phones the object lives in its own gap in the hero and scrolls away with it.
          const box = phone ? anchor?.getBoundingClientRect() : undefined;
          if (box && box.bottom < -120) {
            cv.style.opacity = "0";
            if (!still && !document.hidden) raf = requestAnimationFrame(loop);
            return;
          }
          const t = still ? 0 : clk.getElapsedTime();
          const g = (box ? undefined : POSES[sceneState.name]) ?? POSES["hero"]!;
          (Object.keys(cur) as (keyof Pose)[]).forEach((k) => {
            cur[k] += (g[k] - cur[k]) * (still ? 1 : 0.045);
          });
          const sy = still ? 0 : window.scrollY;
          vel += (sy - ly - vel) * 0.1;
          ly = sy;
          tx += (mx - tx) * 0.05;
          ty += (my - ty) * 0.05;
          rings.forEach((r: any, i: number) => {
            r.scale.setScalar(1 + ((cur.sp - 1) * (i + 1)) / 2);
            if (still) return;
            r.rotation.x +=
              (0.0025 + Math.min(Math.abs(vel), 60) * 0.0005) * (i % 2 ? 1 : -1) * (1 + i * 0.3);
            r.rotation.y += 0.0035 * (i + 1) * 0.5;
          });
          morph(t);
          orbs.forEach((o: any, i: number) => {
            const a = t * (0.5 + i * 0.15) + o.userData.ph,
              d = o.userData.d * (1 + (cur.sp - 1) * 0.5);
            o.position.set(Math.cos(a) * d, Math.sin(a * 1.3) * 0.5, Math.sin(a) * d);
          });
          G.rotation.y = t * 0.08 + tx * 0.6 + sy * 0.0009;
          G.rotation.x = ty * 0.4;
          G.position.set(wide ? cur.x * half * 2 : 0, cur.y * half + Math.sin(t * 0.8) * 0.08, 0);
          G.scale.setScalar(cur.s * (wide ? 0.78 : 0.6));
          if (box) {
            const mid = (box.top + box.height / 2) / (cv.clientHeight || window.innerHeight);
            G.position.y = (0.5 - mid) * 2 * (half / C.aspect) + Math.sin(t * 0.8) * 0.05;
            G.scale.setScalar(0.43 * Math.min(1, C.aspect / 0.46));
          }
          dust.rotation.y = -t * 0.015 - sy * 0.0002;
          dust.position.y = sy * 0.0015;
          cv.style.opacity = String(sceneState.ready ? (wide || box ? cur.o : cur.o * 0.45) : 0);
          R.render(S, C);
          if (!still && !document.hidden) raf = requestAnimationFrame(loop);
        };
        const onVis = () => {
          if (!document.hidden && !still) {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(loop);
          }
        };
        document.addEventListener("visibilitychange", onVis);
        loop();
        // Reduced motion: no animation loop, but keep the object in its place as the page scrolls.
        if (still) {
          window.addEventListener("scroll", loop, { passive: true });
          window.addEventListener("resize", loop);
        }

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", size);
          window.removeEventListener("scroll", loop);
          window.removeEventListener("resize", loop);
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("visibilitychange", onVis);
          pmrem.dispose();
          R.dispose();
        };
      })
      .catch(() => {
        // No 3D (offline, blocked CDN or no WebGL): the page still works without it.
        cv.style.display = "none";
      });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
