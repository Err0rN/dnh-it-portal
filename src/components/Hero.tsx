import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { TRUST_BADGES } from '../data/content';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  float blob(vec2 uv, vec2 center, float radius) {
    float d = length(uv - center);
    return smoothstep(radius, 0.0, d);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

    // Subtle cursor attraction/bend
    vec2 warp = p - m * 0.22;

    float t = u_time * 0.28;
    vec2 c1 = vec2(sin(t) * 0.45, cos(t * 0.8) * 0.3) + m * 0.18;
    vec2 c2 = vec2(cos(t * 0.7) * 0.5, sin(t * 1.1) * 0.35) - m * 0.12;
    vec2 c3 = vec2(sin(t * 1.2 + 2.0) * 0.38, cos(t * 0.6 + 1.0) * 0.42);

    float b1 = blob(warp, c1, 0.85);
    float b2 = blob(warp, c2, 0.9);
    float b3 = blob(p, c3, 0.75);

    vec3 base = vec3(0.973, 0.980, 0.988); // #F8FAFC
    vec3 sky = vec3(0.76, 0.91, 0.99);
    vec3 indigo = vec3(0.82, 0.85, 0.99);
    vec3 violet = vec3(0.92, 0.85, 0.99);

    vec3 col = base;
    col = mix(col, sky, b1 * 0.55);
    col = mix(col, indigo, b2 * 0.50);
    col = mix(col, violet, b3 * 0.40);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
      u_resolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h, false);
      uniforms.u_resolution.value.set(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetMouse.y = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !isTabVisible) return;

      uniforms.u_time.value += clock.getDelta();
      uniforms.u_mouse.value.lerp(targetMouse, 0.06);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [isMobile]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-6"
    >
      {/* Desktop WebGL Mesh Gradient */}
      {!isMobile && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Mobile Lightweight CSS Fallback */}
      {isMobile && (
        <div
          className="absolute inset-0 mobile-glow-wave pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Subtle grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-surface text-xs sm:text-sm font-semibold text-blue-700 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Serving Industrial Plants Across Dadra &amp; Nagar Haveli</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="hero-title font-heading font-extrabold text-[#0F172A]"
        >
          Complete IT Infrastructure,{' '}
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
            One Partner
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="mt-6 text-base sm:text-lg text-[#475569] max-w-3xl mx-auto leading-relaxed"
        >
          From enterprise hardware, industrial networking, and CCTV surveillance to
          custom software development, data backup, and 2-hour SLA Annual Maintenance
          Contracts—engineered for zero-downtime manufacturing in DNH.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 hover:brightness-105 transition-all duration-200 shadow-[0_10px_28px_rgba(37,99,235,0.28)]"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#amc"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-[#0F172A] glass-surface hover:border-blue-500/40 transition-all duration-200"
          >
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Compare AMC Plans
          </a>
        </motion.div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {TRUST_BADGES.map((badge) => (
            <span
              key={badge}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#475569] border border-slate-900/10 bg-white/70"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
