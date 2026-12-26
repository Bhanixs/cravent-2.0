import type { ReactNode } from "react";

export function ProcessPreview({
  className,
  active,
  children,
}: {
  className: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <figure className={`service-process-preview ${className}`} data-active={active}>
      {children}
    </figure>
  );
}
