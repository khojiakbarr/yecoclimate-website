import Image from "next/image";

/**
 * A product cut-out rendered inside a fixed-ratio frame.
 *
 * Product renders are transparent PNGs of wildly different aspect ratios, so they
 * are laid out with `fill` + `object-contain` against a positioned frame. Sizing
 * them with a percentage `max-height` does not work here — the frame's height
 * comes from an aspect ratio, which percentage heights on a replaced element
 * cannot resolve against, and the image overflows its card.
 *
 * @example
 * <ProductImage src={category.image} alt={name} ratio="4/3" glow />
 */
export function ProductImage({
  src,
  alt = "",
  ratio = "4/3",
  sizes = "(max-width: 640px) 90vw, 33vw",
  priority = false,
  glow = false,
  className = "",
  imageClassName = "",
}: {
  src: string;
  alt?: string;
  /**
   * Shape of the frame. `fill` takes its height from the parent instead of an
   * aspect ratio — needed inside height-constrained layouts, where a ratio would
   * make the frame taller than the space available and clip the product.
   */
  ratio?: "4/3" | "square" | "fill";
  sizes?: string;
  priority?: boolean;
  /** Draws the brand glow behind the product. */
  glow?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  const shape =
    ratio === "square"
      ? "aspect-square"
      : ratio === "fill"
        ? "size-full"
        : "aspect-4/3";

  return (
    <div className={`relative ${shape} ${className}`}>
      {glow ? (
        <div
          aria-hidden="true"
          className="glow-brand absolute left-1/2 top-1/2 size-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full"
        />
      ) : null}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-contain p-[8%] ${imageClassName}`}
      />
    </div>
  );
}
