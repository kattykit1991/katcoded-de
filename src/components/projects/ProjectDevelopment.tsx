import type { DevelopmentMethod, Project } from "@/types/project";
import styles from "./ProjectDevelopment.module.css";

const methods: Record<DevelopmentMethod, { label: string; icon: string; aiShare: string; description: string }> = {
  "hand-coded": {
    label: "Hand-coded",
    icon: "👩‍💻",
    aiShare: "KI-Anteil: keiner bis beratend.",
    description: "Der Anwendungscode wurde von mir selbst geschrieben. KI kann als Lernhilfe, zur Erklärung technischer Zusammenhänge oder zur Fehlersuche dienen.",
  },
  "ai-assisted": {
    label: "AI-assisted",
    icon: "🤝",
    aiShare: "KI-Anteil: punktuelle Unterstützung.",
    description: "Ich programmiere überwiegend selbst. KI unterstützt mich bei einzelnen Codeabschnitten, Styling, Fehlerbehebung oder komplexeren technischen Aufgaben.",
  },
  "ai-collaborative": {
    label: "AI-collaborative",
    icon: "✨",
    aiShare: "KI-Anteil: umfangreiche Zusammenarbeit.",
    description: "Die technische Umsetzung entsteht in enger Zusammenarbeit zwischen mir und Coding Agents. Beide Seiten tragen wesentlich zum Anwendungscode bei.",
  },
  "ai-built": {
    label: "AI-built",
    icon: "🤖",
    aiShare: "KI-Anteil: überwiegende bis vollständige Implementierung.",
    description: "Die technische Implementierung erfolgt überwiegend oder vollständig durch KI. Mein Beitrag liegt insbesondere in der Produktvision, Konzeption, Gestaltung, Steuerung und Qualitätssicherung.",
  },
};

export function DevelopmentLabel({
  development,
  detailed = false,
}: {
  development: Project["development"];
  detailed?: boolean;
}) {
  if (development === "concept") {
    return <span>{detailed ? "Eigene Spielkonzeption, noch keine technische KI-Einstufung" : "Eigene Spielkonzeption"}</span>;
  }

  const method = methods[development];
  return <span><span aria-hidden="true">{method.icon} </span><span lang="en">{method.label}</span></span>;
}

export function DevelopmentLegend() {
  return (
    <details className={styles.legend}>
      <summary className={styles.summary}>
        <span className={styles.title}>Wie entstehen meine Projekte?</span>
        <span className={styles.subtitle}>Von handgeschriebenem Code bis zur Zusammenarbeit mit KI.</span>
      </summary>

      <div className={styles.content}>
        <ul className={styles.methods}>
          {Object.entries(methods).map(([id, method]) => (
            <li key={id} className={styles.method}>
              <h2><span aria-hidden="true">{method.icon} </span><span lang="en">{method.label}</span></h2>
              <div aria-hidden="true" className={styles.bar} data-method={id} />
              <p className={styles.share}>{method.aiShare}</p>
              <p>{method.description}</p>
            </li>
          ))}
        </ul>
        <ul className={styles.key} aria-label="Balkenfarben">
          <li><span className={styles.ownWork} aria-hidden="true" /> Eigene Programmierarbeit</li>
          <li><span className={styles.aiWork} aria-hidden="true" /> KI-Implementierung</li>
        </ul>
        <p>Die Balken veranschaulichen die Entwicklungsweise und stellen keine gemessenen Prozentwerte dar.</p>
        <p>Die Kennzeichnungen sind keine Qualitäts- oder Werteskala.</p>
        <p className={styles.transparency}>
          Ich lerne, programmiere, konzipiere und experimentiere auf unterschiedliche Weise. Deshalb kennzeichne ich transparent, wie meine Projekte entstanden sind und welchen persönlichen Beitrag ich geleistet habe.
        </p>
      </div>
    </details>
  );
}
