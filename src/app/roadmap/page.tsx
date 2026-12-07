import ThemedIllustration from "@/components/layout/ThemedIllustration";
import RoadmapBoard from "@/components/roadmap/RoadmapBoard";
import { getPublicRoadmap } from "@/data/roadmap";
import { homeImages } from "@/lib/images";
import styles from "./page.module.css";

export default function RoadmapPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroLayout}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>✨ Ideen werden Wirklichkeit</span>
            <h1>Roadmap</h1>
            <p>
              Ein kleiner Blick in die Zukunft von KATCODED. Was gerade entsteht, welche
              Blerpsis noch auf ihre Zeit warten und was bereits Wirklichkeit geworden ist.
            </p>
            <p className={styles.motto} lang="en">A little direction, a little magic &amp; a lot of Blerpsis.</p>
            <p className={styles.hint}>Ein lebendiger Kompass, kein starrer Zeitplan.</p>
          </div>
          <ThemedIllustration
            src={homeImages.roadmap}
            alt=""
            width={180}
            className={styles.heroImage}
            sizes="(min-width: 40rem) 180px, 112px"
          />
        </div>
      </header>

      <RoadmapBoard entries={getPublicRoadmap()} />
    </div>
  );
}
