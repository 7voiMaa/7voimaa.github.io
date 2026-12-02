import type { ReactNode } from "react";
import { t } from "../i18n";

const NAV = [
  { id: "chart", path: "#/kartta" },
  { id: "analysis", path: "#/analyysi" },
  { id: "powers", path: "#/voimat" },
  { id: "transits", path: "#/kauttakulut" },
  { id: "more", path: "#/lisaa" },
] as const;

export function Layout({
  path,
  moreOpen,
  onMore,
  onCloseMore,
  onGo,
  children,
}: {
  path: string;
  moreOpen: boolean;
  onMore: () => void;
  onCloseMore: () => void;
  onGo: (hash: string) => void;
  children: ReactNode;
}) {
  const ui = t();
  const active = (p: string) => path === p.slice(1) || (p === "#/voimat" && path.startsWith("/voimat"));
  return (
    <div className="app-shell">
      <header className="app-header">
        <button className="brand" style={{ background: "none", border: 0, textAlign: "left", cursor: "pointer", padding: 0 }} onClick={() => onGo("#/")}>
          <strong>{ui.app.name}</strong>
          <span>{ui.app.subtitle}</span>
        </button>
        <button className="icon-btn" aria-label={ui.nav.settings} onClick={() => onGo("#/asetukset")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
          </svg>
        </button>
      </header>
      <main className="page">{children}</main>
      <nav className="bottom-nav">
        {NAV.map((n) => {
          const label = ui.nav[n.id];
          const on = n.id === "more" ? moreOpen : active(n.path);
          return (
            <button
              key={n.id}
              className={on ? "on" : ""}
              onClick={() => (n.id === "more" ? onMore() : onGo(n.path))}
            >
              <NavIcon id={n.id} />
              {label}
            </button>
          );
        })}
      </nav>
      {moreOpen && (
        <>
          <div className="sheet-bg" onClick={onCloseMore} />
          <div className="sheet">
            <h2>{ui.nav.more}</h2>
            {(
              [
                ["#/arkonit", ui.nav.archons],
                ["#/alkemia", ui.nav.alchemy],
                ["#/numerologia", ui.nav.numerology],
                ["#/geometria", ui.nav.geometry],
                ["#/modernit", ui.nav.modern],
                ["#/kirjasto", ui.nav.library],
                ["#/menetelma", ui.nav.methodology],
                ["#/asetukset", ui.nav.settings],
                ["#/profiilit", ui.nav.profiles],
              ] as const
            ).map(([href, label]) => (
              <button
                key={href}
                className="link"
                onClick={() => {
                  onGo(href);
                  onCloseMore();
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

function NavIcon({ id }: { id: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;
  if (id === "chart")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16" />
      </svg>
    );
  if (id === "analysis")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <path d="M6 6h12M6 12h12M6 18h8" />
      </svg>
    );
  if (id === "powers")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="9" r="2" />
        <circle cx="19" cy="9" r="2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="12" cy="13" r="2" />
      </svg>
    );
  if (id === "transits")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8a4 4 0 0 1 0 8" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M5 7h14M5 12h14M5 17h14" />
    </svg>
  );
}
