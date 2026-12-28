import { useState, type PointerEvent } from "react";

export function useProcessSelection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const current = preview ?? selected;

  function stepProps(index: number) {
    return {
      "aria-pressed": selected === index,
      "data-active": current === index,
      onPointerEnter: (event: PointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "mouse") setPreview(index);
      },
      onPointerLeave: () => setPreview(null),
      onPointerCancel: () => setPreview(null),
      onClick: () => {
        setPreview(null);
        setSelected(index);
      },
    };
  }

  return { current, stepProps };
}
