import { useEffect, useRef, useState, type ReactNode } from "react";
import { t } from "../i18n";
import { Logo } from "./Logo";

export function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
}

type Star = { x: number; y: number; r: number; s: number; tw: number };

export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    let raf = 0;
    let last = 0;
    const stars: Star[] = Array.from({ length: 96 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.3,
      s: Math.random() * 0.015 + 0.004,
      tw: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();

    const draw = (w: number, h: number, t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const st of stars) {
        const tw = reduce ? 0.65 : 0.45 + 0.55 * Math.sin(t / 900 + st.tw);
        const y = reduce ? st.y : (st.y + (t * st.s) / 120000) % 1;
        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 224, 210, ${tw})`;
        ctx.arc(st.x * w, y * h, st.r * (w / 900), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduce) {
      draw(canvas.width, canvas.height, 0);
      const onR = () => {
        resize();
        draw(canvas.width, canvas.height, 0);
      };
      window.addEventListener("resize", onR);
      return () => window.removeEventListener("resize", onR);
    }

    const loop = (t: number) => {
      if (document.hidden) {
        raf = requestAnimationFrame(loop);
        return;
      }
      if (t - last > 42) {
        last = t;
        draw(canvas.width, canvas.height, t);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}

export function Cosmos() {
  return (
    <div className="cosmos" aria-hidden="true">
      <Starfield />
      <div className="nebula nebula-a" />
      <div className="nebula nebula-b" />
      <div className="candle candle-a" />
      <div className="candle candle-b" />
      <div className="geom-backdrop">
        <HeaderGeometry />
      </div>
    </div>
  );
}

export function HeaderGeometry() {
  const { d, circle } = heptagram(200, 200, 150, 3);
  return (
    <svg viewBox="0 0 400 400" className="geom-spin">
      <circle cx="200" cy="200" r={circle} fill="none" stroke="rgba(196,163,90,0.18)" strokeWidth="0.6" />
      <path d={d} fill="none" stroke="rgba(196,163,90,0.22)" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="54" fill="none" stroke="rgba(196,163,90,0.12)" strokeWidth="0.5" />
    </svg>
  );
}

function heptagram(cx: number, cy: number, r: number, step: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  let i = 0;
  for (let k = 0; k < 7; k++) {
    i = (i + step) % 7;
    d += ` L ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)}`;
  }
  d += " Z";
  return { d, pts, circle: r };
}

export function HeptagramMark({ className = "hero-mark" }: { className?: string }) {
  return <Logo variant="mark" className={className} />;
}

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const ui = t();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    document.documentElement.classList.add("splash-open");
    return () => document.documentElement.classList.remove("splash-open");
  }, []);

  useEffect(() => {
    const ms = reduce ? 800 : 4200;
    const id = window.setTimeout(onDone, ms);
    return () => window.clearTimeout(id);
  }, [onDone, reduce]);

  return (
    <div className={`splash ${reduce ? "reduce" : ""}`} onClick={onDone} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onDone()}>
      <Logo variant="splash" className="splash-star" />
      <h1 className="shimmer splash-title">{ui.app.name}</h1>
      <p className="splash-sub">{ui.app.subtitle}</p>
      <button className="btn ghost" type="button">
        {ui.splash.skip}
      </button>
    </div>
  );
}

export function PageFade({ children }: { children: ReactNode }) {
  const reduce = usePrefersReducedMotion();
  return <div className={reduce ? undefined : "page-fade"}>{children}</div>;
}
