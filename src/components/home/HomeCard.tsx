import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { uiIcons } from "@/lib/icons";
import styles from "./HomeCard.module.css";

type HomeCardProps = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

export default function HomeCard({ title, description, href, icon, external = false }: HomeCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
      </span>
      <Image
        src={external ? uiIcons.externalLink : uiIcons.arrowRight}
        alt=""
        width={18}
        height={18}
        className={styles.arrow}
        unoptimized
      />
    </Link>
  );
}
