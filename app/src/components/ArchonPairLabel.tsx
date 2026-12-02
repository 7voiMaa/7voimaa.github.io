import { t } from "../i18n";
import { formatArchonPair, getArchonPair, type AlignmentKind } from "../data/archon-pairs";
import type { PlanetId } from "../lib/signs";

export function ArchonPairLabel({
  id,
  className,
  showAlignment = false,
}: {
  id: PlanetId;
  className?: string;
  showAlignment?: boolean;
}) {
  const p = getArchonPair(id);
  const m = t();
  if (!p) return null;
  return (
    <span className={className ?? "archon-pair"}>
      <span className="archon-masc">{p.masculineName}</span>
      <span className="archon-swap" aria-hidden="true">
        {" "}
        ↔{" "}
      </span>
      <span className="archon-fem">{p.feminineName}</span>
      {showAlignment && (
        <span className="fine" style={{ marginLeft: "0.45rem" }}>
          {p.alignment === "lahteen-pari" ? m.archons.sourcePair : m.archons.interpretivePair}
        </span>
      )}
    </span>
  );
}

export function alignmentLabel(kind: AlignmentKind, labels: { sourcePair: string; interpretivePair: string }): string {
  return kind === "lahteen-pari" ? labels.sourcePair : labels.interpretivePair;
}

export { formatArchonPair };
