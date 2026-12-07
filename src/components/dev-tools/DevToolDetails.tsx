import ThemedIcon from "@/components/layout/ThemedIcon";
import { uiIcons } from "@/lib/icons";
import { DevelopmentLabel } from "../projects/ProjectDevelopment";
import dialogStyles from "../projects/ProjectModal.module.css";
import type { DevToolId } from "./devTools";
import styles from "./DevToolDetails.module.css";

const toolkitFiles = [
  ["AGENTS.md", "Zusammenarbeit mit Coding Agents"],
  ["DEV_TOOLS_README.md", "Orientierung innerhalb des Toolkits"],
  ["PROJECT_START.md", "Projektvorbereitung und erster Einstieg"],
  ["PROJECT_REQUIREMENTS.md", "Anforderungen und Projektumfang"],
  ["PROJECT_BUILD_GUIDE.md", "Technische Umsetzung und Entwicklungsabläufe"],
  ["PROJECT_STATE.md", "Aktueller Entwicklungsstand und Wiedereinstieg"],
  ["PROJECT_TESTING.md", "Testing und Qualitätssicherung"],
  ["PROJECT_README.md", "Projektdokumentation"],
  ["NOTES.md", "Gedanken, Ideen und Entwicklungsnotizen"],
];

const grimoireTopics = [
  { title: "Programmiersprachen", icon: uiIcons.code },
  { title: "Frontend", icon: uiIcons.home },
  { title: "Backend", icon: uiIcons.settings },
  { title: "Datenbanken", icon: uiIcons.folder },
  { title: "Testing & Qualität", icon: uiIcons.check },
  { title: "Developer Tools", icon: uiIcons.projects },
];

// Nur Vorschaufarben aus READY_TO_USE 1.0.0: CORE, CUTE_COZY und DARK_MAGICAL
// jeweils tokens.css; EAVA/styles/tokens.css (heller Standard und Bronze).
const designWorlds = [
  { title: "CORE", description: "Die gemeinsame gestalterische und technische Grundlage.", colors: ["#FFF9F0", "#F2C5D4", "#E7DEF3", "#865367"] },
  { title: "🌸 CUTE_COZY", description: "Pastellige Farben, verspielte Details und gemütliche Atmosphäre.", colors: ["#FFF8F0", "#F8D7E6", "#CBECE5", "#E7DDF5"] },
  { title: "🌙 DARK_MAGICAL", description: "Mystische Atmosphäre und eine Prise dunkler Magie.", colors: ["#21152B", "#5C3D70", "#D8C6A3", "#F4EDF8"] },
  { title: "✨ EAVA", description: "Eine visuelle Welt für mein eigenes Fantasy-Universum.", colors: ["#F3E8CE", "#A48B65", "#006BCB", "#B5262F"] },
];

const cssExample = `.card {
  /* Bisschen Luft zum Atmen */
  padding: 1.5rem;

  /* Statt BONK lieber weich */
  border-radius: 1rem;

  /* Text nicht von Sachsen
     bis Mordor ziehen */
  max-width: 65ch;

  /* Kein abruptes HOVER-BONK */
  transition: transform 0.2s ease;
}`;

const javascriptExample = `// Erstmal die ganzen Blerpsis holen
const projects = getProjects();

// Nur fertige Projekte durchlassen.
// Der Rest bleibt in der Werkstatt.
const completed = projects.filter(
  project => project.completed
);`;

export default function DevToolDetails({ id }: { id: DevToolId }) {
  switch (id) {
    case "toolkit":
      return (
        <>
          <section>
            <h3>Über das Tool</h3>
            <p>KAT · DEV TOOLS ist mein persönlicher Werkzeugkasten aus wiederverwendbaren Markdown-Vorlagen. Er begleitet mich von der ersten Projektidee über die technische Umsetzung bis hin zu Testing, Dokumentation und späterer Weiterentwicklung.</p>
            <p>Entstanden ist das Toolkit aus dem Wunsch, meinen kreativen und manchmal sprunghaften Entwicklungsalltag sinnvoll zu strukturieren, ohne mich dabei in starren Prozessen zu verlieren.</p>
          </section>
          <section>
            <h3>Mein Werkzeugkasten</h3>
            <dl className={styles.templateList}>
              {toolkitFiles.map(([file, purpose]) => (
                <div key={file}><dt><code>{file}</code></dt><dd>{purpose}</dd></div>
              ))}
            </dl>
          </section>
          <section>
            <h3>Meine Philosophie</h3>
            <p>Struktur soll mich unterstützen, nicht einsperren. Meine Werkzeuge dürfen sich genauso weiterentwickeln wie meine Projekte und ich selbst.</p>
          </section>
        </>
      );
    case "kat-create":
      return (
        <>
          <section>
            <h3>Über das Tool</h3>
            <p>Warum jedes neue Projekt wieder mit denselben vorbereitenden Schritten beginnen?</p>
            <p>kat-create ist mein persönliches CLI-Tool, das neue Softwareprojekte mit vorbereiteten Ordnerstrukturen, passenden Projektgerüsten und wiederverwendbaren Entwicklungsvorlagen erstellt.</p>
            <p>Das Tool verbindet meine eigene Projektorganisation mit KAT · DEV TOOLS und hilft mir dabei, schneller von einer Idee zur eigentlichen Entwicklung zu gelangen.</p>
          </section>
          <section>
            <h3>Was kat-create kann</h3>
            <ul className={styles.bullets}>
              <li>Unterschiedliche Projekttypen vorbereiten.</li>
              <li>Wiederverwendbare Projektgerüste erstellen.</li>
              <li>Persönliche Entwicklungsvorlagen integrieren.</li>
              <li>Wiederkehrende Vorbereitungsschritte vereinfachen.</li>
            </ul>
          </section>
          <dl className={dialogStyles.metadata}>
            <div><dt>Technologien</dt><dd>Node.js, TypeScript</dd></div>
            <div><dt>Entwicklungsweise</dt><dd><DevelopmentLabel development="ai-assisted" /></dd></div>
          </dl>
          <div className={dialogStyles.links}>
            <a href="https://github.com/kattykit1991/kat-create" target="_blank" rel="noopener noreferrer" className={dialogStyles.link}>
              Auf GitHub ansehen <span aria-hidden="true">↗</span>
            </a>
          </div>
        </>
      );
    case "grimoire":
      return (
        <>
          <section>
            <h3>Über das Grimoire</h3>
            <p>Mein Developer Grimoire ist eine wachsende persönliche Wissenssammlung, in der ich Programmierkonzepte, technische Zusammenhänge und praktische Hilfestellungen festhalte.</p>
            <p>Statt Informationen immer wieder neu zusammensuchen zu müssen, erschaffe ich mir nach und nach mein eigenes Nachschlagewerk. Verständlich, praxisnah und so organisiert, dass ich mich auch nach längeren Pausen wieder zurechtfinde.</p>
          </section>
          <section>
            <h3>Themenbereiche</h3>
            <ul className={styles.topicList}>
              {grimoireTopics.map(({ title, icon }) => (
                <li key={title}><ThemedIcon src={icon} width={20} height={20} />{title}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Meine Philosophie</h3>
            <p>Ich möchte Wissen nicht nur sammeln, sondern verstehen, anwenden und in meinen eigenen Worten festhalten.</p>
            <p>Mein Grimoire wächst deshalb gemeinsam mit meiner Lernreise.</p>
          </section>
          <p className={styles.note}>Persönliche Wissenssammlung, organisiert mit Markdown und Obsidian.</p>
        </>
      );
    case "style-system":
      return (
        <>
          <section>
            <h3>Über das System</h3>
            <p>KAT · STYLE SYSTEM verbindet meine Begeisterung für Gestaltung mit meiner Arbeit als Softwareentwicklerin.</p>
            <p>Anstatt Farben, Abstände und visuelle Elemente für jedes Projekt vollständig neu zu erfinden, entwickle ich eine gemeinsame Grundlage aus wiederverwendbaren Design-Tokens, Icons, Illustrationen und unterschiedlichen Designwelten.</p>
          </section>
          <section>
            <h3>Meine Designwelten</h3>
            <ul className={styles.worlds}>
              {designWorlds.map(({ title, description, colors }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <ul className={styles.swatches} aria-label="Farbbeispiele">
                    {colors.map((color) => (
                      <li key={color} title={color} style={{ backgroundColor: color }}>
                        <span className="sr-only">{color}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Meine Philosophie</h3>
            <p>Nicht jedes Projekt braucht dieselbe Atmosphäre. Trotzdem dürfen meine Projekte eine gemeinsame gestalterische Handschrift besitzen.</p>
          </section>
        </>
      );
    case "lair-theme":
      return (
        <>
          <section>
            <h3>Über das Theme</h3>
            <p>Meine Entwicklungsumgebung ist ein Ort, an dem ich viel Zeit verbringe. Deshalb möchte ich, dass sie nicht nur funktional ist, sondern sich auch ein bisschen nach mir anfühlt.</p>
            <p>Kat Dev Lair ist mein persönliches VS-Code-Theme, das meine eigene gestalterische Identität in meinen Editor bringt.</p>
            <p>Mit individuellen Farben und Icons erschaffe ich mir eine Entwicklungsumgebung, in der ich mich wohlfühle und gerne kreativ arbeite.</p>
          </section>
          <section>
            <h3>Bestandteile</h3>
            <ul className={styles.bullets}>
              <li>Persönliches VS-Code-Farbtheme</li>
              <li>Eigenes Datei- und Ordner-Icon-Theme</li>
              <li>Visuelle Gestaltung passend zu meiner Developer-Identität</li>
            </ul>
          </section>
          <p className={styles.note}>Persönliches Theme für meine eigene Entwicklungsumgebung.</p>
        </>
      );
    case "katcomments":
      return (
        <>
          <section>
            <h3>Über KATCOMMENTS</h3>
            <p>KATCOMMENTS ist meine persönliche Art, Quellcode zu kommentieren und technische Zusammenhänge verständlich festzuhalten.</p>
            <p>Gerade während meiner Lernreise helfen mir Kommentare dabei, nicht nur zu verstehen, was ein Codeabschnitt macht, sondern auch, warum ich ihn auf eine bestimmte Weise geschrieben habe.</p>
            <p>Meine Kommentare dürfen ausführlich, alltagssprachlich und manchmal ein bisschen albern sein. Hauptsache, mein zukünftiges Ich versteht noch, was mein vergangenes Ich da eigentlich veranstaltet hat.</p>
          </section>
          <section>
            <h3>Ein kleiner Einblick</h3>
            <div className={styles.examples}>
              <figure>
                <figcaption>CSS-Beispiel</figcaption>
                <pre><code>{cssExample}</code></pre>
              </figure>
              <figure>
                <figcaption>JavaScript-Beispiel</figcaption>
                <pre><code>{javascriptExample}</code></pre>
              </figure>
            </div>
          </section>
          <section>
            <h3>Meine Philosophie</h3>
            <p>Code darf Persönlichkeit haben. Gute Kommentare sollen Verständnis schaffen, den Wiedereinstieg erleichtern und beim Lernen helfen.</p>
            <p>Und wenn sie mich dabei gelegentlich zum Schmunzeln bringen, umso besser.</p>
          </section>
          <p className={styles.note} lang="en">Written for humans. Including future me.</p>
        </>
      );
  }
}
