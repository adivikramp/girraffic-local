import type { DownloadArgs } from "@templates/templates.types";
import { getPreviewIframe } from "./iframe-messaging";

const downloadTemplateImage = async ({
  templateId,
  format,
  mime,
}: DownloadArgs): Promise<void> => {
  const iframe = getPreviewIframe();
  const doc = iframe?.contentDocument;
  if (!doc?.documentElement) return;

  const fonts = (doc as Document & { fonts?: FontFaceSet }).fonts;
  if (fonts?.ready) await fonts.ready;

  const w = doc.documentElement.clientWidth || format.width;
  const h = doc.documentElement.clientHeight || format.height;

  const { toPng, toJpeg } = await import("html-to-image");
  const opts = {
    width: w,
    height: h,
    canvasWidth: w * 2,
    canvasHeight: h * 2,
    pixelRatio: 2,
    cacheBust: true,
  };
  const dataUrl =
    mime === "image/png"
      ? await toPng(doc.documentElement, opts)
      : await toJpeg(doc.documentElement, { ...opts, quality: 0.95 });

  const ext = mime === "image/png" ? "png" : "jpg";
  const filename = `${templateId}-${format.id}.${ext}`;

  const blob = await (await fetch(dataUrl)).blob();

  const file = new File([blob], filename, { type: mime });
  const nav = navigator as Navigator & {
    canShare?: (data: { files: File[] }) => boolean;
  };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file] });
      return;
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = objectUrl;
  link.rel = "noopener";
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000);
};

export { downloadTemplateImage };
