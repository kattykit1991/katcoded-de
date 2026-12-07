import Image, { type ImageProps } from "next/image";
import type { Illustration } from "@/lib/images";

type Props = Omit<ImageProps, "src"> & { src: Illustration };

export default function ThemedIllustration({ src, alt, className = "", ...props }: Props) {
  return (
    <>
      <Image {...props} src={src.cozy} alt={alt} className={`kat-cozy-art ${className}`} />
      {/* Gleiche sizes für beide Themes: Next liefert die passende WebP-Größe für den Bildrahmen. */}
      <Image
        {...props}
        src={src.dark}
        alt={alt}
        className={`kat-dark-art ${className}`}
        priority={false}
        preload={false}
      />
    </>
  );
}
