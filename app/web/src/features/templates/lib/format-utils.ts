import {
  FORMATS,
  MAX_PREVIEW_HEIGHT,
  MAX_PREVIEW_WIDTH,
} from "@templates/templates.constants";
import type { Format, FormatId } from "@templates/templates.types";

const getFormat = (id: FormatId): Format => {
  return FORMATS.find((f) => f.id === id) ?? FORMATS[0];
};

const getPreviewScale = (format: Format): number => {
  return Math.min(
    1,
    MAX_PREVIEW_WIDTH / format.width,
    MAX_PREVIEW_HEIGHT / format.height,
  );
};

export { getFormat, getPreviewScale };
