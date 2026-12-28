import type { CSSProperties } from "react";

/**
 * Renders a Figma-exported SVG inline so CSS can animate its layers (Figma exports each layer
 * name as an id). Ids get a prefix so several SVGs on one page don't clash.
 * The SVG files are our own design exports, not user content.
 */
function prefixIds(svg: string, prefix: string) {
  return svg
    .replace(/\bid="([^"]+)"/g, `id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${prefix}-$1"`);
}

export function InlineSvg({
  svg,
  prefix,
  className,
  label,
  style,
}: {
  svg: string;
  prefix: string;
  className?: string;
  label?: string;
  style?: CSSProperties | undefined;
}) {
  return (
    <div
      className={className}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: prefixIds(svg, prefix) }}
    />
  );
}
