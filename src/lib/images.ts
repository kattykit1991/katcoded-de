import type { StaticImageData } from "next/image";
import notebook from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/49-cozy-notebook.webp";
import laptop from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/48-sticker-laptop.webp";
import catmug from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/06-cozy-cat-mug.webp";
import bookstack from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/52-book-stack.webp";
import crewCoding from "../../design-system/CUTE_COZY/assets/cozy-originals/scenes/crew-coding.webp";
import codeSymbols from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/55-code-symbols.webp";
import aboutPixelkat from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/development/05-hyperfocus-laptop.webp";
import aboutFloof from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelbabies/floof/floof-personality.webp";
import aboutNibbs from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelbabies/nibbs/nibbs-cozy.webp";
import aboutPloepp from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelbabies/plopp/plopp-personality.webp";
import pinkPencil from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/50-pink-pencil.webp";
import hairChopsticks from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/51-hair-chopsticks.webp";
import fluffySocks from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/53-fluffy-socks.webp";
import catCharm from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/54-cat-charm.webp";
import magicDust from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/56-magic-dust.webp";
import magicalStars from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/57-magical-stars.webp";
import littleHearts from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/58-little-hearts.webp";
import projectStickyNotes from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/59-project-sticky-notes.webp";
import ideaBulb from "../../design-system/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/60-idea-bulb.webp";
import darkCrewCoding from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/scenes/crew-coding.webp";
import darkCatmug from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/06-cozy-cat-mug.webp";
import darkAboutFloof from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelbabies/floof/floof-personality.webp";
import darkNotebook from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/49-cozy-notebook.webp";
import darkLaptop from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/48-sticker-laptop.webp";
import darkBookstack from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/52-book-stack.webp";
import darkCodeSymbols from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/55-code-symbols.webp";
import darkAboutPixelkat from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/development/05-hyperfocus-laptop.webp";
import darkAboutNibbs from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelbabies/nibbs/nibbs-cozy.webp";
import darkAboutPloepp from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelbabies/plopp/plopp-personality.webp";
import darkPinkPencil from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/50-pink-pencil.webp";
import darkFluffySocks from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/53-fluffy-socks.webp";
import darkCatCharm from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/54-cat-charm.webp";
import darkMagicalStars from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/57-magical-stars.webp";
import darkLittleHearts from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/58-little-hearts.webp";
import darkProjectStickyNotes from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/59-project-sticky-notes.webp";
import darkIdeaBulb from "../../design-system/DARK_MAGICAL/assets/dark-magical-originals/pixelkat/accessories/60-idea-bulb.webp";

// Zuordnung aus der freigegebenen DARK_MAGICAL-Motivzuordnung. Mehrere Seiten teilen sich dieselben Paare.
export type Illustration = Readonly<{ cozy: StaticImageData; dark: StaticImageData }>;

const illustrations = {
  crewCoding: { cozy: crewCoding, dark: darkCrewCoding },
  catmug: { cozy: catmug, dark: darkCatmug },
  aboutFloof: { cozy: aboutFloof, dark: darkAboutFloof },
  notebook: { cozy: notebook, dark: darkNotebook },
  laptop: { cozy: laptop, dark: darkLaptop },
  bookstack: { cozy: bookstack, dark: darkBookstack },
  codeSymbols: { cozy: codeSymbols, dark: darkCodeSymbols },
  aboutPixelkat: { cozy: aboutPixelkat, dark: darkAboutPixelkat },
  aboutNibbs: { cozy: aboutNibbs, dark: darkAboutNibbs },
  aboutPloepp: { cozy: aboutPloepp, dark: darkAboutPloepp },
  pinkPencil: { cozy: pinkPencil, dark: darkPinkPencil },
  fluffySocks: { cozy: fluffySocks, dark: darkFluffySocks },
  catCharm: { cozy: catCharm, dark: darkCatCharm },
  magicalStars: { cozy: magicalStars, dark: darkMagicalStars },
  littleHearts: { cozy: littleHearts, dark: darkLittleHearts },
  projectStickyNotes: { cozy: projectStickyNotes, dark: darkProjectStickyNotes },
  ideaBulb: { cozy: ideaBulb, dark: darkIdeaBulb },
} satisfies Record<string, Illustration>;

export const homeImages = {
  projects: illustrations.notebook,
  devtools: illustrations.laptop,
  aboutme: illustrations.catmug,
  roadmap: illustrations.bookstack,
  hero: illustrations.crewCoding,
};

export const pageImages = {
  projects: illustrations.codeSymbols,
};

export const aboutImages = {
  pixelkat: illustrations.aboutPixelkat,
  floof: illustrations.aboutFloof,
  nibbs: illustrations.aboutNibbs,
  ploepp: illustrations.aboutPloepp,
};

export const accessoryImages = {
  catMug: illustrations.catmug,
  stickerLaptop: illustrations.laptop,
  cozyNotebook: illustrations.notebook,
  pinkPencil: illustrations.pinkPencil,
  hairChopsticks,
  bookStack: illustrations.bookstack,
  fluffySocks: illustrations.fluffySocks,
  catCharm: illustrations.catCharm,
  codeSymbols: illustrations.codeSymbols,
  magicDust,
  magicalStars: illustrations.magicalStars,
  littleHearts: illustrations.littleHearts,
  projectStickyNotes: illustrations.projectStickyNotes,
  ideaBulb: illustrations.ideaBulb,
};
