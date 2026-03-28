import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decayRate: number;
  size: number;
  color: string;
}

export function useMouseEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: -200, y: -200 });
  const ringPosRef = useRef({ x: -200, y: -200 });
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = [
      "#3b82f6",
      "#8b5cf6",
      "#06b6d4",
      "#a78bfa",
      "#60a5fa",
      "#c084fc",
    ];

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseRef.current = { x: clientX, y: clientY };

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${clientX - 6}px, ${clientY - 6}px)`;
      }

      // Parallax
      const nx = (clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ny = (clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      document.documentElement.style.setProperty("--mx", nx.toString());
      document.documentElement.style.setProperty("--my", ny.toString());

      // Throttle particle spawn
      const now = Date.now();
      if (now - lastSpawnRef.current > 25) {
        lastSpawnRef.current = now;
        const count = 2;
        for (let i = 0; i < count; i++) {
          const color = COLORS[Math.floor(Math.random() * COLORS.length)];
          particlesRef.current.push({
            x: clientX + (Math.random() - 0.5) * 8,
            y: clientY + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 2.5,
            vy: (Math.random() - 0.5) * 2.5 - 0.8,
            life: 1,
            decayRate: 0.018 + Math.random() * 0.012,
            size: 2.5 + Math.random() * 3,
            color,
          });
        }
      }
    };

    const onMouseLeave = () => {
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = "0";
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = "0";
    };
    const onMouseEnter = () => {
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = "1";
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = "1";
    };

    const animate = () => {
      // Smooth ring follow
      ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * 0.1;
      ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * 0.1;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate(${ringPosRef.current.x - 20}px, ${ringPosRef.current.y - 20}px)`;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.98;
        p.life -= p.decayRate;

        const alpha = Math.max(0, p.life);
        const alphaHex = Math.floor(alpha * 255)
          .toString(16)
          .padStart(2, "0");
        const radius = p.size * alpha;
        if (radius <= 0) continue;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${alphaHex}`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };
    animFrameRef.current = requestAnimationFrame(animate);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return { canvasRef, cursorDotRef, cursorRingRef };
}
