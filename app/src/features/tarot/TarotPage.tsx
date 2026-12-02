import { useMemo, useState, type ReactNode } from "react";
import { Layout, Tag, go, useHash } from "../../components/ui";
import { BlogDeeperLink } from "../../components/BlogDeeperLink";
import { MAJOR_ARCANA, type MajorCard, cardFromSlugOrId } from "../../data/tarot";
import { formatArchonPair } from "../../data/archon-pairs";
import { DOMICILE_RULER, PLANET_FI } from "../../lib/signs";
import { t } from "../../i18n";
import {
  deriveDailyTarot,
  formatDayRulerLine,
  formatReason,
} from "./deriveTarot";
import { assetUrl } from "../../lib/assetUrl";

function DateNav({
  setOffset,
  weekdayFi,
  iso,
  isToday,
}: {
  setOffset: (n: number | ((p: number) => number)) => void;
  weekdayFi: string;
  iso: string;
  isToday: boolean;
}) {
  const m = t();
  const label = DateTimeLabel(iso, weekdayFi);
  return (
    <div className="date-nav" aria-label={m.tarot.dateNav}>
      <button type="button" className="icon-btn" aria-label={m.tarot.prevDay} onClick={() => setOffset((n) => n - 1)}>
        ‹
      </button>
      <div className="date-nav-label">
        <strong>{label}</strong>
        <small>{isToday ? m.tarot.today : iso}</small>
      </div>
      <button type="button" className="icon-btn" aria-label={m.tarot.nextDay} onClick={() => setOffset((n) => n + 1)}>
        ›
      </button>
    </div>
  );
}

function DateTimeLabel(iso: string, weekdayFi: string) {
  const [y, mo, d] = iso.split("-");
  return `${weekdayFi} ${d}.${mo}.${y}`;
}

function CardArt({ card, className, onClick }: { card: MajorCard; className?: string; onClick?: () => void }) {
  const img = (
    <img
      className={className ?? "tarot-art"}
      src={assetUrl(card.image)}
      alt={`${card.numeral} ${card.name}`}
      width={800}
      height={1200}
    />
  );
  if (!onClick) return img;
  return (
    <button type="button" className="tarot-art-btn" onClick={onClick} aria-label={card.name}>
      {img}
    </button>
  );
}

function correspondenceLine(card: MajorCard): string {
  const parts = [card.correspondence];
  if (card.planetId) {
    const pair = formatArchonPair(card.planetId);
    if (pair) parts.push(pair);
    if (card.metal) parts.push(card.metal);
  } else if (card.sign) {
    const ruler = DOMICILE_RULER[card.sign];
    parts.push(`hallitsija ${PLANET_FI[ruler]}`);
  }
  return parts.join(" · ");
}

function DetailBody({ card }: { card: MajorCard }) {
  const m = t();
  return (
    <>
      <p className="tarot-corr muted">{correspondenceLine(card)}</p>
      {card.planetId && (
        <p className="fine">
          <button className="text-link" type="button" onClick={() => go(`/voimat/${card.planetId}`)}>
            {m.tarot.openPlanet}
          </button>
          {" · "}
          <button className="text-link" type="button" onClick={() => go("/arkonit")}>
            {m.tarot.openArchons}
          </button>
        </p>
      )}
      <div className="card">
        <Tag kind="astrologinen" />
        <p>{card.tradition}</p>
      </div>
      <div className="card">
        <Tag kind="moderni" />
        <p>{card.reading}</p>
      </div>
    </>
  );
}

function Landing({ offset, setOffset }: { offset: number; setOffset: (n: number | ((p: number) => number)) => void }) {
  const m = t();
  const day = useMemo(() => deriveDailyTarot(offset), [offset]);
  return (
    <div className="tarot-page">
      <h1 className="shimmer">{m.tarot.title}</h1>
      <p className="lede">{m.tarot.lede}</p>
      <DateNav
        setOffset={setOffset}
        weekdayFi={day.weekdayFi}
        iso={day.iso}
        isToday={day.isToday}
      />
      <h2>{m.tarot.dailyCard}</h2>
      <CardArt card={day.card} className="tarot-art tarot-art-hero" onClick={() => go(`/tarot/kortti/${day.card.slug}`)} />
      <p className="tarot-hero-name serif">
        {day.card.numeral} {day.card.name}
      </p>
      <p>
        <Tag kind="tahtitieteellinen" /> {formatReason(day.reason)}
      </p>
      <p>
        <Tag kind="astrologinen" /> {formatDayRulerLine(day.dayRuler, day.dayRulerCard)}
      </p>
      <div className="tarot-actions">
        <button className="btn full" type="button" onClick={() => go("/tarot/asetelma")}>
          {m.tarot.spread}
        </button>
        <button className="btn ghost full" type="button" onClick={() => go("/tarot/kortit")}>
          {m.tarot.cards}
        </button>
      </div>
      {!day.isToday && (
        <p>
          <button className="text-link" type="button" onClick={() => setOffset(0)}>
            {m.tarot.backToday}
          </button>
        </p>
      )}
    </div>
  );
}

function SpreadView({ offset, setOffset }: { offset: number; setOffset: (n: number | ((p: number) => number)) => void }) {
  const m = t();
  const day = useMemo(() => deriveDailyTarot(offset), [offset]);
  const slots: { key: "tietoisuus" | "ote" | "liukeneminen"; card: MajorCard }[] = [
    { key: "tietoisuus", card: day.spread.tietoisuus },
    { key: "ote", card: day.spread.ote },
    { key: "liukeneminen", card: day.spread.liukeneminen },
  ];
  return (
    <div className="tarot-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/tarot")}>
          {m.tarot.backToTarot}
        </button>
      </p>
      <h1 className="shimmer">{m.tarot.spread}</h1>
      <p className="lede">{m.tarot.spreadLede}</p>
      <DateNav
        setOffset={setOffset}
        weekdayFi={day.weekdayFi}
        iso={day.iso}
        isToday={day.isToday}
      />
      <div className="tarot-spread">
        {slots.map(({ key, card }) => (
          <button
            key={key}
            type="button"
            className="tarot-spread-slot"
            onClick={() => go(`/tarot/kortti/${card.slug}`)}
          >
            <span className="tarot-slot-label">{m.tarot[key]}</span>
            <CardArt card={card} className="tarot-art tarot-art-spread" />
            <span className="serif tarot-slot-name">
              {card.numeral} {card.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function GridView() {
  const m = t();
  return (
    <div className="tarot-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/tarot")}>
          {m.tarot.backToTarot}
        </button>
      </p>
      <h1 className="shimmer">{m.tarot.cards}</h1>
      <p className="lede">{m.tarot.gridLede}</p>
      <div className="tarot-grid">
        {MAJOR_ARCANA.map((card) => (
          <button
            key={card.id}
            type="button"
            className="tarot-grid-item"
            onClick={() => go(`/tarot/kortti/${card.slug}`)}
          >
            <CardArt card={card} className="tarot-art tarot-art-grid" />
            <span className="tarot-grid-caption">
              {card.numeral} {card.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DetailView({ keyName }: { keyName: string }) {
  const m = t();
  const card = cardFromSlugOrId(keyName);
  if (!card) {
    return (
      <div className="tarot-page">
        <p>{m.tarot.notFound}</p>
        <button className="text-link" type="button" onClick={() => go("/tarot")}>
          {m.tarot.backToTarot}
        </button>
      </div>
    );
  }
  return (
    <div className="tarot-page">
      <p>
        <button className="text-link" type="button" onClick={() => go("/tarot")}>
          {m.tarot.backToTarot}
        </button>
      </p>
      <CardArt card={card} className="tarot-art tarot-art-hero" />
      <h1 className="shimmer">
        {card.numeral} {card.name}
      </h1>
      <DetailBody card={card} />
      <BlogDeeperLink topic={{ type: "tarot", id: card.slug }} />
    </div>
  );
}

export function TarotPage() {
  const m = t();
  const path = useHash().split("?")[0] || "/tarot";
  const [offset, setOffset] = useState(0);
  let body: ReactNode;
  if (path === "/tarot/asetelma") body = <SpreadView offset={offset} setOffset={setOffset} />;
  else if (path === "/tarot/kortit") body = <GridView />;
  else {
    const det = path.match(/^\/tarot\/kortti\/([^/]+)$/);
    if (det) body = <DetailView keyName={decodeURIComponent(det[1])} />;
    else body = <Landing offset={offset} setOffset={setOffset} />;
  }
  return <Layout title={m.tarot.title}>{body}</Layout>;
}
