import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Layout, Tag } from "../../components/ui";
import { content } from "../../content";
import { t } from "../../i18n";
import { CHALDEAN_ORDER, PLANET_GLYPH, WEEKDAY_RULERS, colorForPlanet, type PlanetId } from "../../lib/signs";

export function GeometryPage() {
  const m = t();
  const text = content().geometry;
  return (
    <Layout title={m.geometry.title}>
      <h1>{m.geometry.title}</h1>
      <p>{m.geometry.intro}</p>
      <h2>{m.geometry.cube}</h2>
      <Tag kind="alkemistinen" />
      <p>{text.cube}</p>
      <Cube />
      <h2>{m.geometry.spiral}</h2>
      <p>{text.spiral}</p>
      <Spiral />
      <h2>{m.geometry.serpent}</h2>
      <p>{text.serpent}</p>
      <Serpent />
      <h2>{m.geometry.circle}</h2>
      <p>{text.circle}</p>
      <CircleFig />
      <h2>{m.geometry.seven}</h2>
      <p>{text.seven}</p>
      <Heptagram label={m.geometry.chaldean} order={CHALDEAN_ORDER} />
      <Heptagram label={m.geometry.weekday} order={WEEKDAY_RULERS} />
      <h2>{m.geometry.ouroboros}</h2>
      <p>{text.ouroboros}</p>
      <Ouroboros />
    </Layout>
  );
}

function Cube() {
  const [rot, setRot] = useState({ x: 0.5, y: 0.7 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const verts = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  ];
  const edges: [number, number][] = [
    [0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7],
  ];
  const project = (v: number[]) => {
    let [x, y, z] = v;
    const cx = Math.cos(rot.x), sx = Math.sin(rot.x);
    const cy = Math.cos(rot.y), sy = Math.sin(rot.y);
    let y1 = y * cx - z * sx;
    let z1 = y * sx + z * cx;
    const x2 = x * cy + z1 * sy;
    const z2 = -x * sy + z1 * cy;
    const f = 80 / (3 + z2);
    return { x: 160 + x2 * f, y: 110 + y1 * f };
  };
  const pts = verts.map(project);
  const onDown = (e: PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({ x: r.x + dy * 0.01, y: r.y + dx * 0.01 }));
  };
  return (
    <svg className="geom-stage" viewBox="0 0 320 220" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => (drag.current = null)}>
      {edges.map(([a, b], i) => (
        <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke="#7a78a0" strokeWidth="1.4" />
      ))}
    </svg>
  );
}

function Spiral() {
  const [t0, setT0] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT0((t) => t + 0.04), 40);
    return () => clearInterval(id);
  }, []);
  const d: string[] = [];
  for (let i = 0; i < 240; i++) {
    const a = i * 0.18 + t0;
    const r = 4 + i * 0.35;
    const x = 160 + r * Math.cos(a);
    const y = 110 + r * Math.sin(a);
    d.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg className="geom-stage" viewBox="0 0 320 220">
      <path d={d.join(" ")} fill="none" stroke="#c4a35a" strokeWidth="1.3" />
    </svg>
  );
}

function Serpent() {
  const [t0, setT0] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT0((t) => t + 0.05), 40);
    return () => clearInterval(id);
  }, []);
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = 20 + i * 3.5;
    const y = 110 + Math.sin(i * 0.25 + t0) * 36 + Math.sin(i * 0.08) * 10;
    pts.push(`${i === 0 ? "M" : "L"}${x},${y}`);
  }
  return (
    <svg className="geom-stage" viewBox="0 0 320 220">
      <path d={pts.join(" ")} fill="none" stroke="#6a9a74" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function CircleFig() {
  return (
    <svg className="geom-stage" viewBox="0 0 320 220">
      <circle cx="160" cy="110" r="70" fill="none" stroke="#d4af37" strokeWidth="1.5" />
      <circle cx="160" cy="110" r="3" fill="#d4af37" />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const r = (a * Math.PI) / 180;
        return <line key={a} x1="160" y1="110" x2={160 + 70 * Math.cos(r)} y2={110 + 70 * Math.sin(r)} stroke="#d4af37" strokeOpacity="0.35" />;
      })}
    </svg>
  );
}

function Heptagram({ label, order }: { label: string; order: PlanetId[] }) {
  const pts = order.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
    return { x: 160 + 80 * Math.cos(a), y: 110 + 80 * Math.sin(a), id: order[i] };
  });
  const lines = pts.map((p, i) => {
    const q = pts[(i + 2) % 7];
    return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={colorForPlanet(p.id)} strokeOpacity="0.85" />;
  });
  return (
    <div>
      <p className="fine">{label}</p>
      <svg className="geom-stage" viewBox="0 0 320 220">
        {lines}
        {pts.map((p) => (
          <text key={p.id} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fill={colorForPlanet(p.id)} fontSize="14">
            {PLANET_GLYPH[p.id]}
          </text>
        ))}
      </svg>
    </div>
  );
}

function Ouroboros() {
  const [t0, setT0] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT0((t) => t + 0.02), 40);
    return () => clearInterval(id);
  }, []);
  return (
    <svg className="geom-stage" viewBox="0 0 320 220">
      <circle cx="160" cy="110" r="70" fill="none" stroke="#c4a35a" strokeWidth="6" strokeDasharray="12 8" strokeDashoffset={-t0 * 20} />
      <circle cx="160" cy="40" r="7" fill="#c4a35a" />
    </svg>
  );
}
