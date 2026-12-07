import ThemedIllustration from "@/components/layout/ThemedIllustration";
import DevToolsGallery from "@/components/dev-tools/DevToolsGallery";
import { accessoryImages, homeImages } from "@/lib/images";
import styles from "./page.module.css";

const developerLair = [
  {
    title: "🌸 Mein VS-Code-Setup",
    description: "Meine Entwicklungsumgebung passe ich an meine eigene Arbeitsweise an. Ein übersichtlicher Editor, persönliche Einstellungen, eigene Themes und hilfreiche Erweiterungen machen VS Code zu meiner kleinen digitalen Werkstatt.",
    sticker: accessoryImages.codeSymbols,
  },
  {
    title: "📁 KAT_DEV_SYSTEM",
    description: "Mein persönliches Entwicklungssystem, in dem meine Softwareprojekte, Developer Tools, Designressourcen, Wissenssammlungen und Dokumentationen ihren eigenen Platz finden. Ein Zuhause für all meine Entwicklungsblerpsis.",
    sticker: accessoryImages.cozyNotebook,
  },
  {
    title: "💜 Mein Workflow",
    description: "Von einem spontanen Brainblerp über erste Konzepte und praktische Experimente bis hin zur benutzbaren Software. Meine Werkzeuge helfen mir dabei, den Überblick zu behalten, ohne meine kreative Freiheit einzuschränken.",
    sticker: accessoryImages.ideaBulb,
  },
  {
    title: "✨ Meine digitalen Sparringspartner",
    description: "KI begleitet mich beim Lernen, Brainstorming, Verstehen technischer Zusammenhänge und bei ausgewählten Entwicklungsaufgaben. Mit ChatGPT und Codex kann ich Ideen erkunden, Lösungen hinterfragen und unterschiedliche Arbeitsweisen ausprobieren.",
    sticker: accessoryImages.magicalStars,
  },
];

export default function DevToolsPage() {
  return (
    <>
      <header className={styles.hero}>
        <div className={styles.heroLayout}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>✨ Kleine Helfer für große Ideen</span>
            <h1>Dev Tools</h1>
            <p>
              Selbst entwickelte Werkzeuge, gesammeltes Wissen und kleine Helferlein, die
              meinen kreativen Entwicklungsalltag ein bisschen weniger chaotisch machen.
            </p>
            <p className={styles.motto}>Chaos mit tragenden Wänden.</p>
          </div>
          <ThemedIllustration
            src={homeImages.devtools}
            alt=""
            width={180}
            className={styles.heroImage}
            sizes="(min-width: 40rem) 180px, 112px"
          />
        </div>
      </header>

      <section className={styles.section} aria-labelledby="made-by-kat">
        <header className={styles.sectionIntro}>
          <h2 id="made-by-kat" lang="en">Made by Kat</h2>
          <p>Meine eigenen Werkzeuge, Systeme und Wissenssammlungen.</p>
        </header>
        <DevToolsGallery />
      </section>

      <section className={styles.section} aria-labelledby="developer-lair">
        <header className={styles.sectionIntro}>
          <h2 id="developer-lair" lang="en">My Developer Lair</h2>
          <p>Ein kleiner Blick hinter die Kulissen meiner Entwicklerhöhle.</p>
        </header>
        <div className={styles.lairGrid}>
          {developerLair.map(({ title, description, sticker }) => (
            <article key={title} className={styles.environmentCard}>
              <header className={styles.environmentHeading}>
                <h3>{title}</h3>
                <ThemedIllustration src={sticker} alt="" width={56} sizes="56px" className={styles.environmentSticker} />
              </header>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
