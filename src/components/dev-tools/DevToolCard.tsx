import ThemedIllustration from "@/components/layout/ThemedIllustration";
import type { DevTool } from "./devTools";
import styles from "./DevToolCard.module.css";

type DevToolCardProps = {
  tool: DevTool;
  onSelect: (button: HTMLButtonElement) => void;
};

export default function DevToolCard({ tool, onSelect }: DevToolCardProps) {
  return (
    <article className={styles.card}>
      <header className={styles.heading}>
        <div>
          <h3>{tool.title}</h3>
          <span className={styles.status}>{tool.status}</span>
        </div>
        <ThemedIllustration src={tool.sticker} alt="" width={64} className={styles.sticker} sizes="64px" />
      </header>
      <p>{tool.cardText}</p>
      <button
        type="button"
        onClick={(event) => onSelect(event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Tool ansehen: ${tool.title}`}
        className={styles.openButton}
      >
        Details ansehen <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}
