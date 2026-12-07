import ThemedIllustration from "@/components/layout/ThemedIllustration";
import { homeImages } from "@/lib/images";
import styles from "./HomeHero.module.css";

export default function HomeHero() {
  return (
    <section id="home" aria-labelledby="welcome-title" className={styles.hero}>
      <div className={styles.layout}>
        <ThemedIllustration
          src={homeImages.hero}
          alt="Pixelkat und ihre kleine Coding-Crew"
          className={styles.image}
          sizes="(min-width: 48rem) 304px, (min-width: 36rem) 256px, 208px"
        />

        <div className={styles.text}>
          <p className={styles.badge}>✨ Willkommen in meiner Developer-Welt</p>
          <h1 id="welcome-title">Hi, ich bin Kat! 💜</h1>
          <p className={styles.subtitle} lang="en">Developer World, Creative Chaos &amp; Indie Game Dreams</p>
          <p className={styles.description}>
            Angehende Softwareentwicklerin, kreative Weltenbauerin und leidenschaftliche
            Blerpsi-Bändigerin. Ich entwickle Software, erschaffe Fantasy-Welten und
            verwandle spontane Ideen in benutzbare Dinge™.
          </p>
          <p className={styles.motto} lang="en">Embrace the chaotic side of life.</p>
        </div>
      </div>
    </section>
  );
}
