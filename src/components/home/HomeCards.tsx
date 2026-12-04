import Image from "next/image";
import { uiIcons } from "@/lib/icons";
import HomeCard from "./HomeCard";
import styles from "./HomeCards.module.css";

// Für die vier fehlenden Motive übernimmt die Startseite die Strichstärke der CUTE_COZY-Icons.
const localIconPaths = {
  tool: "M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8l-5.2 5.2a2 2 0 0 0 2.8 2.8l5.2-5.2a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.6-2.6Z",
  heart: "M20.8 9c0 3.8-4.9 7.7-8.8 10.1C8.1 16.7 3.2 12.8 3.2 9a4.6 4.6 0 0 1 8.8-1.8A4.6 4.6 0 0 1 20.8 9Z",
  map: "m3.5 6 5-2 7 2 5-2v14l-5 2-7-2-5 2V6Zm5-2v14m7-12v14",
  gamepad: "M8 7h8a4.5 4.5 0 0 1 4.4 3.6l1 4.5a2.1 2.1 0 0 1-3.5 2.1l-2.4-2.1h-7l-2.4 2.1a2.1 2.1 0 0 1-3.5-2.1l1-4.5A4.5 4.5 0 0 1 8 7Zm0 3v3.5m-1.75-1.75h3.5m5.25-.75h.01m2.5 2h.01",
};

function HomeIcon({ name }: { name: keyof typeof localIconPaths }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={localIconPaths[name]} />
    </svg>
  );
}

export default function HomeCards() {
  return (
    <nav aria-label="Einstiege in meine Developer-Welt" className={styles.navigation}>
      <ul className={styles.cards}>
        <li>
          <HomeCard
            title="Meine Projekte"
            description="Software, Apps & kreative Experimente"
            href="/projects"
            icon={<Image src={uiIcons.code} alt="" width={24} height={24} unoptimized />}
          />
        </li>
        <li>
          <HomeCard
            title="Dev Tools"
            description="Kleine Helfer für große Ideen"
            href="/dev-tools"
            icon={<HomeIcon name="tool" />}
          />
        </li>
        <li>
          <HomeCard
            title="Über mich"
            description="Meine Dev Identity & Lernreise"
            href="/about"
            icon={<HomeIcon name="heart" />}
          />
        </li>
        <li>
          <HomeCard
            title="Roadmap"
            description="Was gerade entsteht"
            href="/roadmap"
            icon={<HomeIcon name="map" />}
          />
        </li>
        <li>
          <HomeCard
            title="Game Development"
            description="Fantasy-Welten & eigene Spiele"
            href="/projects?rubric=games"
            icon={<HomeIcon name="gamepad" />}
          />
        </li>
        <li>
          <HomeCard
            title="GitHub"
            description="Ein Blick in meine Code-Werkstatt"
            href="https://github.com/kattykit1991"
            icon={<Image src={uiIcons.github} alt="" width={24} height={24} unoptimized />}
            external
          />
        </li>
      </ul>
    </nav>
  );
}
