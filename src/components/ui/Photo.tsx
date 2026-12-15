import { images, sized, srcSet, type ImageKey, type SiteImage } from "@/lib/images";

interface PhotoProps {
  image: ImageKey;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** extra props for the inner <img>, e.g. data attributes used by motion */
  imgProps?: React.ImgHTMLAttributes<HTMLImageElement> & Record<`data-${string}`, string | boolean>;
  grain?: boolean;
  children?: React.ReactNode;
}

/**
 * Art-directed image frame. Uses a plain <img> with a responsive srcset so
 * that motion (parallax/scale) can target the element directly.
 */
export function Photo({ image, className = "", imgClassName = "", sizes = "100vw", priority, imgProps, grain, children }: PhotoProps) {
  const img: SiteImage = images[image];
  return (
    <div className={`photo ${grain ? "grain" : ""} ${className}`} data-image-source={img.source}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sized(img, 1600)}
        srcSet={srcSet(img)}
        sizes={sizes}
        alt={img.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={{ objectPosition: img.focus ?? "50% 50%" }}
        className={imgClassName}
        {...imgProps}
      />
      {children}
    </div>
  );
}

/**
 * Photo that drifts vertically inside its frame as the page scrolls.
 * The image is over-sized (120%) so the drift never reveals an edge.
 */
export function ParallaxPhoto({ image, className = "", sizes, strength = 12 }: { image: ImageKey; className?: string; sizes?: string; strength?: number }) {
  return (
    <div className={`photo ${className}`}>
      <div className="absolute inset-x-0 -top-[10%] h-[120%]" data-parallax={String(strength)}>
        <Photo image={image} sizes={sizes} className="h-full w-full" />
      </div>
    </div>
  );
}
