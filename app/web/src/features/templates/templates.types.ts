/*
Template Editor
*/
interface EditorSidebarProps {
  metadata: TemplateMetadata;
  fields: Record<string, string>;
  format: Format;
  onFieldChange: (key: string, value: string) => void;
}

interface FieldControlProps {
  field: TemplateField;
  value: string;
  colorValue?: string;
  onChange: (key: string, value: string) => void;
}

interface FormatToolbarProps {
  activeFormat: FormatId;
  downloading: boolean;
  onFormatChange: (format: FormatId) => void;
  onDownload: (mime: ImageMime) => void;
}

interface PreviewCanvasProps {
  templateId: string;
  format: Format;
  activeFormatId: string;
  scale: number;
}

interface EditorMobileControlsProps {
  metadata: TemplateMetadata;
  fields: Record<string, string>;
  activeFormat: FormatId;
  downloading: boolean;
  onFieldChange: (key: string, value: string) => void;
  onFormatChange: (format: FormatId) => void;
  onDownload: (mime: ImageMime) => void;
}

/*
Template Gallery
*/
interface TemplateCardProps {
  template: GalleryTemplate;
}

/*
Template Editor Hook
*/
type ImageMime = "image/png" | "image/jpeg";

/*
lib
*/
interface DownloadArgs {
  templateId: string;
  format: Format;
  mime: ImageMime;
}

/*
Template Store
*/
type MobileSheet = "fields" | "export" | null;

interface TemplateEditorStore {
  metadata: TemplateMetadata | null;
  fields: Record<string, string>;
  activeFormat: FormatId;
  downloading: boolean;
  mobileSheet: MobileSheet;

  loadMetadata: (metadata: TemplateMetadata) => void;
  setField: (key: string, value: string) => void;
  setActiveFormat: (format: FormatId) => void;
  setDownloading: (downloading: boolean) => void;
  openSheet: (sheet: Exclude<MobileSheet, null>) => void;
  closeSheet: () => void;
  reset: () => void;
}

/*
Shared Domain Types
*/
type FieldType = "text" | "textarea" | "color" | "image";

interface FieldColorControl {
  default: string;
  targets: unknown[];
}

interface TemplateField {
  key: string;
  label: string;
  type: FieldType;
  default: string;
  color?: FieldColorControl;
}

interface TemplateMetadata {
  id: string;
  name: string;
  dimensions: { width: number; height: number };
  fields: TemplateField[];
}

interface Format {
  id: string;
  label: string;
  sub: string;
  width: number;
  height: number;
}

type FormatId = "landscape" | "square" | "story";

interface GalleryTemplate {
  id: string;
  name: string;
  description: string;
  tag: string;
}

export type {
  EditorSidebarProps,
  FieldControlProps,
  FormatToolbarProps,
  PreviewCanvasProps,
  EditorMobileControlsProps,
  TemplateCardProps,
  ImageMime,
  DownloadArgs,
  TemplateEditorStore,
  MobileSheet,
  FieldType,
  FieldColorControl,
  TemplateField,
  TemplateMetadata,
  Format,
  FormatId,
  GalleryTemplate,
};
