import ThemedIcon from "@/components/layout/ThemedIcon";
import ThemedIllustration from "@/components/layout/ThemedIllustration";
import Link from "next/link";
import type { ReactNode } from "react";
import { uiIcons } from "@/lib/icons";
import { aboutImages, accessoryImages, homeImages, type Illustration } from "@/lib/images";
import ChapterNavigation from "./ChapterNavigation";
import * as copy from "./content";
import styles from "./page.module.css";

const chapters = [
  { id: "softwareentwicklung", title: "Ich als Softwareentwicklerin", label: "Software\u00adentwicklung", icon: uiIcons.code },
  { id: "developer-identity", title: "Meine Developer Identity", label: "Developer Identity", icon: uiIcons.settings },
  { id: "produktentwicklung", title: "Ich als kreative Produktentwicklerin", label: "Produkt\u00adentwicklung", icon: uiIcons.ideas },
  { id: "game-studios", title: "KATCODED Game Studios", label: "Game Studios", icon: uiIcons.projects },
  { id: "gremlin", title: "Kat als Mens… äh, Gremlin", label: "Beyond the Code", icon: uiIcons.accent },
  { id: "tiny-chaos-crew", title: "Meet the Tiny Chaos Crew", label: "Tiny Chaos Crew", icon: uiIcons.info },
] as const;

const toolbox = [
  { title: "Webentwicklung · Lernbereiche", icon: uiIcons.code, tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { title: "Erste Erfahrungen in der IT-Ausbildung", icon: uiIcons.file, tools: ["C++", "HTML", "Datenbanken"] },
  { title: "Werkzeuge im Projektalltag", icon: uiIcons.github, tools: ["Visual Studio Code", "Git", "GitHub"] },
];

function Paragraphs({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => <p key={line}>{line}</p>);
}

function IllustratedPanel({
  image,
  imageFirst,
  children,
}: {
  image: Illustration;
  imageFirst?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.illustratedPanel} data-image-first={imageFirst}>
      <div className={styles.panelText}>{children}</div>
      <ThemedIllustration src={image} alt="" width={240} sizes="(min-width: 64rem) 240px, (min-width: 40rem) 180px, 112px" />
    </div>
  );
}

function Cards({
  items,
  variant = "principles",
  splitTitle,
}: {
  items: readonly { title: string; text: string; href?: string }[];
  variant?: "principles" | "small" | "hobbies";
  splitTitle?: boolean;
}) {
  return (
    <ul className={styles.cardGrid} data-variant={variant}>
      {items.map(({ title, text, href }) => {
        // Das letzte Trennzeichen markiert den englischen Leitsatz.
        const separator = splitTitle ? title.lastIndexOf(" – ") : -1;
        const heading = separator < 0 ? title : title.slice(0, separator);
        return (
          <li key={title} className={styles.card}>
            <h4>{href ? <Link href={href}>{heading}</Link> : heading}</h4>
            {separator >= 0 && <p className={styles.tagline} lang="en">{title.slice(separator + 3)}</p>}
            <p>{text}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Details({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <dl className={styles.details}>
      {items.map(({ title, text }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Motto({ lines }: { lines: readonly string[] }) {
  return (
    <div className={styles.motto}>
      <ThemedIcon src={uiIcons.accent} width={32} height={32} />
      <Paragraphs lines={lines} />
    </div>
  );
}

function Chapter({
  chapter,
  children,
}: {
  chapter: (typeof chapters)[number];
  children: ReactNode;
}) {
  return (
    <section className={styles.chapter} data-chapter={chapter.id} aria-labelledby={chapter.id}>
      {children}
      <a className={styles.backLink} href="#kapitel">
        <ThemedIcon src={uiIcons.chevronLeft} width={16} height={16} />
        Zur Kapitelwahl
      </a>
    </section>
  );
}

export default function AboutPage() {
  const [software, developer, product, games, gremlin, crew] = chapters;

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.heroLabel} lang="en">The many sides of Kat</p>
          <h1>✨ Der Gremlin hinter KATCODED</h1>
          <p className={styles.lead} lang="en">One Gremlin. Many hats. Infinite Blerpsis.</p>
        </div>
        <ThemedIllustration src={homeImages.aboutme} alt="" width={180} className={styles.heroImage} sizes="(min-width: 40rem) 180px, 100px" priority />
      </header>

      <ChapterNavigation chapters={chapters}>
        <Chapter chapter={software}>
          <IllustratedPanel image={aboutImages.pixelkat}>
            <h2 id={software.id}>{software.title}</h2>
            <h3>Mein Weg zur Softwareentwicklung</h3>
            <Paragraphs lines={copy.journey} />
          </IllustratedPanel>

          <div className={styles.learning}>
            <div className={styles.learningIntro}>
              <h3>Meine Lernreise</h3>
              <p className={styles.tagline}>{copy.learning[0]}</p>
              <p>{copy.learning[1]}</p>
              <ThemedIllustration src={homeImages.roadmap} alt="" width={145} sizes="145px" />
            </div>
            <div>
              <Cards items={copy.learningCards} variant="small" />
              <p className={styles.qualityNote}>{copy.qualityNote}</p>
            </div>
          </div>

          <div className={styles.storyPair}>
            <div>
              <h3>Von der Idee zum eigenen Projekt</h3>
              <Paragraphs lines={copy.ownProjects} />
            </div>
            <div>
              <h3>Wohin meine Reise gehen soll</h3>
              <Paragraphs lines={copy.career} />
            </div>
          </div>

          <div className={styles.toolbox}>
            <h3>Mein technischer Werkzeugkasten</h3>
            <div className={styles.toolGrid}>
              {toolbox.map(({ title, icon, tools }) => (
                <div key={title}>
                  <ThemedIcon src={icon} width={24} height={24} />
                  <h4>{title}</h4>
                  <ul className={styles.tags}>
                    {tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Chapter>

        <Chapter chapter={developer}>
          <IllustratedPanel image={accessoryImages.codeSymbols}>
            <h2 id={developer.id}>{developer.title}</h2>
            <p className={styles.kicker}>{copy.developerIntro[0]}</p>
            <p className={styles.statement}>{copy.developerIntro[1]}</p>
            <p className={styles.tagline} lang="en">{copy.developerIntro[2]}</p>
            <Paragraphs lines={copy.developerIntro.slice(3)} />
          </IllustratedPanel>
          <section className={styles.group}>
            <h3>Meine sieben Entwicklungsprinzipien</h3>
            <Cards items={copy.developerPrinciples} splitTitle />
          </section>
          <IllustratedPanel image={accessoryImages.cozyNotebook} imageFirst>
            <h3>Meine Architekturphilosophie</h3>
            <p className={styles.tagline}>{copy.architecture[0]}</p>
            <Paragraphs lines={copy.architecture.slice(1, 3)} />
            <blockquote className={styles.inlineQuote}>{copy.architecture[3]}</blockquote>
            <p>{copy.architecture[4]}</p>
          </IllustratedPanel>
          <Motto lines={copy.developerMotto} />
        </Chapter>

        <Chapter chapter={product}>
          <IllustratedPanel image={accessoryImages.ideaBulb} imageFirst>
            <h2 id={product.id}>{product.title}</h2>
            <p className={styles.kicker}>{copy.productIntro[0]}</p>
            <p className={styles.statement}>{copy.productIntro[1]}</p>
            <Paragraphs lines={copy.productIntro.slice(2)} />
          </IllustratedPanel>
          <section className={styles.group}>
            <h3>Meine Produktphilosophie</h3>
            <Cards items={copy.productPrinciples} />
          </section>
          <IllustratedPanel image={accessoryImages.projectStickyNotes}>
            <h3>Kreativität trifft künstliche Intelligenz</h3>
            <Paragraphs lines={copy.workingWithAI.slice(0, -1)} />
            <p className={styles.tagline}>{copy.workingWithAI.at(-1)}</p>
          </IllustratedPanel>
          <section className={styles.group}>
            <h3>Von Brainblerps zu Produkten</h3>
            <Cards items={copy.productExamples} variant="small" />
          </section>
          <Motto lines={copy.productMotto} />
        </Chapter>

        <Chapter chapter={games}>
          <IllustratedPanel image={accessoryImages.magicalStars}>
            <h2 id={games.id}>{games.title}</h2>
            <p className={styles.kicker}>{copy.gameIntro[0]}</p>
            <p className={styles.statement} lang="en">{copy.gameIntro[1]}</p>
            <p className={styles.tagline} lang="en">{copy.gameIntro[2]}</p>
            <Paragraphs lines={copy.gameIntro.slice(3)} />
          </IllustratedPanel>
          <section className={styles.group}>
            <h3>Meine Game Design Philosophy</h3>
            <Cards items={copy.gamePrinciples} />
          </section>
          <blockquote className={styles.gameQuote}>{copy.gameQuote}</blockquote>

          <div className={styles.gameReading}>
            <section className={styles.manifesto}>
              <h3>Meine Verantwortung als Spieleentwicklerin</h3>
              <p className={styles.tagline} lang="en">{copy.manifestoIntro[0]}</p>
              <p>{copy.manifestoIntro[1]}</p>
              <Details items={copy.manifesto} />
              <p>{copy.manifestoEnd}</p>
            </section>
            <section className={styles.inspirations}>
              <h3>Spiele, die mich inspirieren</h3>
              <Details items={copy.inspirations} />
              <ThemedIllustration src={homeImages.roadmap} alt="" width={150} sizes="150px" />
            </section>
          </div>

          <div className={styles.pulse}>
            <div>
              <h3>Meine eigene Welt</h3>
              <p className={styles.kicker}>{copy.pulse[0]}</p>
              <h4>{copy.pulse[1]}</h4>
            </div>
            <div>
              <Paragraphs lines={copy.pulse.slice(2, 4)} />
              <p className={styles.pulseThemes}>{copy.pulse[4]}</p>
            </div>
          </div>

          <IllustratedPanel image={accessoryImages.pinkPencil} imageFirst>
            <h3>Meine Vision für die Zukunft</h3>
            <Paragraphs lines={copy.gameVision} />
          </IllustratedPanel>
          <Motto lines={copy.gameMotto} />
        </Chapter>

        <Chapter chapter={gremlin}>
          <IllustratedPanel image={accessoryImages.fluffySocks} imageFirst>
            <h2 id={gremlin.id}>{gremlin.title}</h2>
            <p className={styles.kicker}>{copy.hobbiesIntro[0]}</p>
            <p className={styles.statement} lang="en">{copy.hobbiesIntro[1]}</p>
            <p className={styles.tagline} lang="en">{copy.hobbiesIntro[2]}</p>
            <Paragraphs lines={copy.hobbiesIntro.slice(3)} />
          </IllustratedPanel>
          <div className={styles.gremlinLayout}>
            <section>
              <h3>The many hobbies of a Gremlin</h3>
              <Cards items={copy.hobbies} variant="hobbies" />
            </section>
            <section className={styles.factSheet}>
              <div className={styles.factHeader}>
                <h3>Gremlin Facts</h3>
                <ThemedIllustration src={accessoryImages.catCharm} alt="" width={72} sizes="72px" />
              </div>
              <Details items={copy.facts} />
            </section>
          </div>
          <IllustratedPanel image={accessoryImages.littleHearts}>
            <h3>Kreativität kennt keine Abteilungsgrenzen</h3>
            <Paragraphs lines={copy.creativity} />
          </IllustratedPanel>
          <Motto lines={copy.gremlinMotto} />
        </Chapter>

        <Chapter chapter={crew}>
          <IllustratedPanel image={homeImages.hero}>
            <h2 id={crew.id}>{crew.title}</h2>
            <p className={styles.statement} lang="en">{copy.crewIntro[0]}</p>
            <p>{copy.crewIntro[1]}</p>
          </IllustratedPanel>
          <ul className={styles.crewGrid}>
            {copy.crew.map(({ name, role, image, alt, text, quote }) => (
              <li key={name} className={styles.crewCard}>
                <div className={styles.crewPortrait}>
                  <ThemedIllustration src={aboutImages[image]} alt={alt} width={200} sizes="(min-width: 64rem) 200px, 152px" />
                </div>
                <div className={styles.crewText}>
                  <h3>{name}</h3>
                  <p className={styles.tagline} lang="en">{role}</p>
                  <p>{text}</p>
                  <blockquote>{quote}</blockquote>
                </div>
              </li>
            ))}
          </ul>
          <IllustratedPanel image={accessoryImages.catMug} imageFirst>
            <h3>Gemeinsam sind wir KATCODED</h3>
            <Paragraphs lines={copy.crewEnd} />
          </IllustratedPanel>
          <Motto lines={copy.crewMotto} />
        </Chapter>
      </ChapterNavigation>

      <aside className={styles.illustrationNote} aria-labelledby="illustration-note-title">
        <ThemedIcon src={uiIcons.info} width={24} height={24} />
        <div>
          <h2 id="illustration-note-title">Ein Hinweis zu meinen Illustrationen</h2>
          <p>Die Illustrationen und Pixelart-Elemente auf dieser Website wurden bisher mithilfe generativer KI erstellt.</p>
          <p>Die Motive, Charaktere und ihre Gestaltung entwickle ich als Teil meiner eigenen kreativen Ideenwelt. Langfristig möchte ich die Website zunehmend mit selbst gezeichneter Pixelart ergänzen.</p>
          <p>Mir ist wichtig, transparent mit dem Einsatz von KI umzugehen und offen zu zeigen, wie meine Projekte entstehen.</p>
        </div>
      </aside>
    </div>
  );
}
