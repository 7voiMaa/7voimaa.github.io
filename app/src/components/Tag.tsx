import { knowledgeTag, type KnowledgeKind } from "../lib/colors";
import { t } from "../i18n";

export function Tag({ kind }: { kind: KnowledgeKind }) {
  const meta = knowledgeTag[kind];
  const label = t().tags[kind];
  return (
    <span className="tag" style={{ color: meta.color }}>
      {label}
    </span>
  );
}
