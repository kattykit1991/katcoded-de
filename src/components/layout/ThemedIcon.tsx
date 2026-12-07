import Image, { type StaticImageData } from "next/image";
import { uiIcons } from "@/lib/icons";
import accent from "../../../design-system/DARK_MAGICAL/icons/accent.svg";
import arrowRight from "../../../design-system/DARK_MAGICAL/icons/arrow-right.svg";
import check from "../../../design-system/DARK_MAGICAL/icons/check.svg";
import chevronLeft from "../../../design-system/DARK_MAGICAL/icons/chevron-left.svg";
import chevronRight from "../../../design-system/DARK_MAGICAL/icons/chevron-right.svg";
import code from "../../../design-system/DARK_MAGICAL/icons/code.svg";
import externalLink from "../../../design-system/DARK_MAGICAL/icons/external-link.svg";
import file from "../../../design-system/DARK_MAGICAL/icons/file.svg";
import folder from "../../../design-system/DARK_MAGICAL/icons/folder.svg";
import github from "../../../design-system/DARK_MAGICAL/icons/github.svg";
import home from "../../../design-system/DARK_MAGICAL/icons/home.svg";
import ideas from "../../../design-system/DARK_MAGICAL/icons/ideas.svg";
import info from "../../../design-system/DARK_MAGICAL/icons/info.svg";
import projects from "../../../design-system/DARK_MAGICAL/icons/projects.svg";
import settings from "../../../design-system/DARK_MAGICAL/icons/settings.svg";

// Die Original-SVGs tragen ihre Akzentfarbe selbst. Beide Motive haben dieselben Maße.
const darkVariants: Record<string, StaticImageData> = {
  [uiIcons.accent.src]: accent,
  [uiIcons.arrowRight.src]: arrowRight,
  [uiIcons.check.src]: check,
  [uiIcons.chevronLeft.src]: chevronLeft,
  [uiIcons.chevronRight.src]: chevronRight,
  [uiIcons.code.src]: code,
  [uiIcons.externalLink.src]: externalLink,
  [uiIcons.file.src]: file,
  [uiIcons.folder.src]: folder,
  [uiIcons.github.src]: github,
  [uiIcons.home.src]: home,
  [uiIcons.ideas.src]: ideas,
  [uiIcons.info.src]: info,
  [uiIcons.projects.src]: projects,
  [uiIcons.settings.src]: settings,
};

type Props = {
  src: StaticImageData;
  width: number;
  height: number;
  className?: string;
};

export default function ThemedIcon({ src, className = "", ...size }: Props) {
  const darkIcon = darkVariants[src.src];

  return (
    <>
      <Image src={src} alt="" {...size} className={darkIcon ? `kat-cozy-art ${className}` : className} unoptimized />
      {darkIcon && <Image src={darkIcon} alt="" {...size} className={`kat-dark-art ${className}`} unoptimized />}
    </>
  );
}
