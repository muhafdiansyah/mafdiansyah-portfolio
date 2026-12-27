"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalDir;

  // Ashima 3D Simplex Noise
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float getHeight(vec3 p, float t) {
    float n1 = snoise(vec3(p.x * 0.2 + t * 0.1 + uMouse.x * 0.22, p.y * 0.22 - t * 0.07 + uMouse.y * 0.16, t * 0.08));
    float n2 = snoise(vec3(p.x * 0.42 - t * 0.07, p.y * 0.36 + t * 0.08, t * 0.12 + 2.4)) * 0.34;
    return (n1 + n2) * 0.98;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float h = getHeight(pos, uTime);
    pos.z += h;

    // Approximate perturbed normal for glossy silk-shader specular sheen
    float eps = 0.08;
    float hx = getHeight(position + vec3(eps, 0.0, 0.0), uTime);
    float hy = getHeight(position + vec3(0.0, eps, 0.0), uTime);
    vec3 tangent = normalize(vec3(eps, 0.0, hx - h));
    vec3 bitangent = normalize(vec3(0.0, eps, hy - h));
    vNormalDir = normalize(cross(tangent, bitangent));
    vElevation = h;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormalDir;

  void main() {
    // Palette aligned with DESIGN.md and the red/cyan studio portrait
    vec3 colObsidian = vec3(0.039, 0.039, 0.043); // #0A0A0B
    vec3 colWine     = vec3(0.24, 0.055, 0.045);  // deep terracotta shadow
    vec3 colEmber    = vec3(0.91, 0.365, 0.247);  // #E85D3F
    vec3 colCyan     = vec3(0.384, 0.773, 0.847); // #62C5D8

    float elev = clamp((vElevation + 1.1) * 0.5, 0.0, 1.0);
    float diag = smoothstep(0.1, 0.95, vUv.x * 0.72 + (1.0 - vUv.y) * 0.28);

    // Base flowing organic blend
    vec3 color = mix(colObsidian, colWine, smoothstep(0.08, 0.55, elev));
    color = mix(color, colEmber, smoothstep(0.38, 0.88, elev) * (0.45 + 0.55 * diag));

    // Cool cyan ridge counter-light (mirrors portrait rim shadow)
    float cyanBand = smoothstep(0.55, 0.92, elev) * smoothstep(0.35, 0.95, vUv.y);
    color = mix(color, colCyan, cyanBand * 0.42);

    // Sculpted shader specular highlight (ShaderGradient silk sheen)
    vec3 lightDir = normalize(vec3(0.55, 0.45, 0.75));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normalize(vNormalDir), halfVec), 0.0), 18.0);
    color += mix(colEmber, colCyan, vUv.y) * spec * 0.28;

    // Smooth elliptical edge vignette so shader melts seamlessly into #0A0A0B
    float dist = length((vUv - vec2(0.56, 0.44)) * vec2(1.22, 1.38));
    float vignette = smoothstep(0.98, 0.18, dist);
    color = mix(colObsidian, color, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * ShaderGradientHero: 3D WebGL GLSL flowing ShaderGradient mesh built on Three.js.
 * Delivers ShaderGradient's sculpted liquid-silk aesthetic in obsidian, ember,
 * and cyan with zero React 19 peer conflicts, auto-pausing when scrolled offscreen.
 */
export function ShaderGradientHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !container) return;

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, -0.6, 5.2);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setSize(width, height);
        renderer.setClearColor(0x0a0a0b, 1);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        const uniforms = {
          uTime: { value: 1.4 },
          uMouse: { value: new THREE.Vector2(0, 0) },
        };

        const geometry = new THREE.PlaneGeometry(14, 10, 112, 112);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -0.38;
        mesh.rotation.z = 0.08;
        scene.add(mesh);

        const targetMouse = { x: 0, y: 0 };
        const onPointerMove = (e: PointerEvent) => {
          targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 1.4;
          targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 1.4;
        };

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          if (prefersReduced) renderer.render(scene, camera);
        };

        const observer = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.02 }
        );
        observer.observe(container);

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        // Render initial frame immediately (also serves static reduced-motion state)
        renderer.render(scene, camera);

        let lastTime = performance.now();
        const animate = () => {
          if (cancelled) return;
          rafId = requestAnimationFrame(animate);
          if (!isVisible) {
            lastTime = performance.now();
            return;
          }

          const now = performance.now();
          const delta = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          uniforms.uTime.value += delta * 0.55;
          uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.045;
          uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.045;

          camera.position.x = uniforms.uMouse.value.x * 0.22;
          camera.position.y = -0.6 + uniforms.uMouse.value.y * 0.16;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };

        if (!prefersReduced) {
          animate();
        }

        cleanup = () => {
          cancelAnimationFrame(rafId);
          observer.disconnect();
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          if (renderer.domElement.parentElement === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        // Fallback gracefully to solid obsidian ground if WebGL is unavailable
      }
    };

    init();

    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        ref={containerRef}
        style={{
          maskImage: "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)",
        }}
        className="absolute inset-0 h-full w-full opacity-80 blur-[2px] scale-105"
      />
      {/* Editorial readability & seamless top/bottom #0A0A0B feather masks */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/78 via-[#0A0A0B]/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0A0B]/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 bg-gradient-to-b from-transparent via-[#0A0A0B]/75 to-[#0A0A0B]" />
    </div>
  );
}
