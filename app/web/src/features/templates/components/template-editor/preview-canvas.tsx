"use client";

import { PREVIEW_IFRAME_ID } from "@templates/lib/iframe-messaging";
import type { PreviewCanvasProps } from "@templates/templates.types";
import { useEffect, useRef, useState } from "react";

const PreviewCanvas = ({
  templateId,
  format,
  activeFormatId,
  scale,
}: PreviewCanvasProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(scale);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = wrap?.parentElement;

    const apply = () => {
      if (!wrap || !stage) return;
      const styles = getComputedStyle(stage);
      const padX =
        Number.parseFloat(styles.paddingLeft) +
        Number.parseFloat(styles.paddingRight);
      const padY =
        Number.parseFloat(styles.paddingTop) +
        Number.parseFloat(styles.paddingBottom);
      const availW = stage.clientWidth - padX;
      const availH = stage.clientHeight - padY;
      const next = Math.min(1, availW / format.width, availH / format.height);
      if (next > 0) setFit(next);
    };

    apply();
    const ro = new ResizeObserver(apply);
    if (stage) ro.observe(stage);
    return () => ro.disconnect();
  }, [format.width, format.height]);

  return (
    <div
      ref={wrapRef}
      className="shrink-0 overflow-hidden"
      style={{ width: format.width * fit, height: format.height * fit }}
    >
      <iframe
        key={`${templateId}-${activeFormatId}`}
        id={PREVIEW_IFRAME_ID}
        title={`${templateId} preview`}
        src={`/templates/${templateId}/${templateId}.html`}
        width={format.width}
        height={format.height}
        className="origin-top-left border-0"
        style={{ transform: `scale(${fit})` }}
      />
    </div>
  );
};

export { PreviewCanvas };
