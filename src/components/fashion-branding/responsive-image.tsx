type ResponsiveImageProps = {
  src: string;
  widths: number[];
  sizes: string;
  alt: string;
};

export function ResponsiveImage({ src, widths, sizes, alt }: ResponsiveImageProps) {
  const base = src.replace(/\.png$/, "");
  const srcSet = widths.map((width) => `${base}-${width}.webp ${width}w`).join(", ");

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img className="fill-image" loading="lazy" decoding="async" src={src} alt={alt} />
    </picture>
  );
}
