import type { ReactNode } from "react";
import { BrandMark } from "./Logo";
import { useEffect, useState } from "react";
import { t } from "../i18n";
import { knowledgeTag, type KnowledgeKind } from "../lib/colors";

export function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash.slice(1) || "/");
  useEffect(() => {
    const on = () => setHash(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash || "/";
}

export function go(path: string): void {
  window.location.hash = path.startsWith("/") ? path : "/" + path;
}

export function Tag({ kind }: { kind: KnowledgeKind }) {
  const meta = knowledgeTag[kind];
  const label = t().tags[kind];
  return (
    <span className="tag" style={{ color: meta.color }}>
      {label}
    </span>
  );
}

export function Layout({
  title,
  subtitle,
  children,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const m = t();
  const hash = useHash();
  const [more, setMore] = useState(false);
  const path = hash.split("?")[0];
  const tab = (id: string) => (path === id || (id !== "/" && path.startsWith(id)) ? "on" : "");

  const moreItems: [string, string][] = [
    ["/huoneet", m.nav.houses],
    ["/tarot", m.nav.tarot],
    ["/kammio", m.nav.occult],
    ["/kauttakulut", m.nav.transits],
    ["/arkonit", m.nav.archons],
    ["/alkemia", m.nav.alchemy],
    ["/numerologia", m.nav.numerology],
    ["/geometria", m.nav.geometry],
    ["/modernit", m.nav.modern],
    ["/kirjasto", m.nav.library],
    ["/menetelma", m.nav.methodology],
    ["/asetukset", m.nav.settings],
    ["/profiilit", m.nav.profiles],
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" onClick={() => go("/")} style={{ cursor: "pointer" }}>
          <BrandMark className="brand-logo" />
          <div className="brand-text">
            <strong className="serif shimmer">{title ?? m.app.name}</strong>
            <small>{subtitle ?? m.app.subtitle}</small>
          </div>
        </div>
        <button className="icon-btn" aria-label={m.nav.settings} onClick={() => go("/asetukset")}>
          ⚙
        </button>
      </header>
      <main className="page">{children}</main>
      <nav className="bottom-nav">
        <button
          className={path === "/" || path === "/kollektiivi" || path === "/ylosnousu" ? "on" : ""}
          onClick={() => go("/")}
        >
          <span className="g">✧</span>
          {m.nav.collective}
        </button>
        <button className={tab("/kartta")} onClick={() => go("/kartta")}>
          <span className="g">◉</span>
          {m.nav.chart}
        </button>
        <button className={tab("/analyysi")} onClick={() => go("/analyysi")}>
          <span className="g">☰</span>
          {m.nav.analysis}
        </button>
        <button className={tab("/voimat")} onClick={() => go("/voimat")}>
          <span className="g">✶</span>
          {m.nav.powers}
        </button>
        <button className={more ? "on" : ""} onClick={() => setMore(true)}>
          <span className="g">⋯</span>
          {m.nav.more}
        </button>
      </nav>
      {more && (
        <>
          <div className="sheet-bg" onClick={() => setMore(false)} />
          <div className="sheet">
            <div className="muted" style={{ marginBottom: 8 }}>
              {m.nav.more}
            </div>
            {moreItems.map(([href, label]) => (
              <button
                key={href}
                className="row"
                onClick={() => {
                  setMore(false);
                  go(href);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
