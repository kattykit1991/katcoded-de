import type { StaticImageData } from "next/image";
import { accessoryImages, homeImages } from "@/lib/images";

export type DevToolId = "toolkit" | "kat-create" | "grimoire" | "style-system" | "lair-theme" | "katcomments";

export interface DevTool {
  id: DevToolId;
  title: string;
  status: string;
  cardText: string;
  sticker: StaticImageData;
}

export const devTools: DevTool[] = [
  {
    id: "toolkit",
    title: "KAT · DEV TOOLS",
    status: "Version 1.0.0",
    cardText: "Mein persönlicher Markdown-Werkzeugkasten für strukturierte Projektstarts, nachvollziehbare Entwicklung und ein bisschen weniger Dokumentationschaos.",
    sticker: accessoryImages.projectStickyNotes,
  },
  {
    id: "kat-create",
    title: "kat-create",
    status: "Version 1.0.0",
    cardText: "Weniger Projektordner-Chaos, mehr Zeit für Blerpsis. Mein persönliches CLI-Tool für einen unkomplizierten Projektstart.",
    sticker: accessoryImages.stickerLaptop,
  },
  {
    id: "grimoire",
    title: "Developer Grimoire",
    status: "Wächst stetig",
    cardText: "Meine persönliche Sammlung aus Entwicklerwissen, Cheatsheets, kleinen Aha-Momenten und Dingen, die ich garantiert irgendwann wieder nachschlagen werde.",
    sticker: homeImages.roadmap,
  },
  {
    id: "style-system",
    title: "KAT · STYLE SYSTEM",
    status: "In Entwicklung",
    cardText: "Meine eigene kleine Sammlung visueller Welten. Wiederverwendbare Designstile, kreative Assets und eine gemeinsame gestalterische Grundlage für meine Projekte.",
    sticker: accessoryImages.pinkPencil,
  },
  {
    id: "lair-theme",
    title: "Kat Dev Lair",
    status: "Version 1.0.0",
    cardText: "Ein VS Code, das sich nach Zuhause anfühlt. Mein persönliches Farb- und Icon-Theme für meine kleine Entwicklerhöhle.",
    sticker: accessoryImages.catMug,
  },
  {
    id: "katcomments",
    title: "KATCOMMENTS™",
    status: "Persönlicher Standard",
    cardText: "Verständliche Codekommentare, kleine Gedächtnisstützen und eine gesunde Portion Gremlin-Humor.",
    sticker: accessoryImages.codeSymbols,
  },
];
