import { DEFAULT_FORMAT_ID } from "@templates/templates.constants";
import type { TemplateEditorStore } from "@templates/templates.types";
import { create } from "zustand";

const useTemplateStore = create<TemplateEditorStore>((set) => ({
  metadata: null,
  fields: {},
  activeFormat: DEFAULT_FORMAT_ID,
  downloading: false,
  mobileSheet: null,

  loadMetadata: (metadata) =>
    set({
      metadata,
      fields: Object.fromEntries(
        metadata.fields.flatMap((f) => {
          const entries: [string, string][] = [[f.key, f.default]];
          if (f.color) entries.push([`${f.key}__color`, f.color.default]);
          return entries;
        }),
      ),
    }),
  setField: (key, value) =>
    set((state) => ({ fields: { ...state.fields, [key]: value } })),
  setActiveFormat: (activeFormat) => set({ activeFormat }),
  setDownloading: (downloading) => set({ downloading }),
  openSheet: (mobileSheet) => set({ mobileSheet }),
  closeSheet: () => set({ mobileSheet: null }),
  reset: () =>
    set({
      metadata: null,
      fields: {},
      activeFormat: DEFAULT_FORMAT_ID,
      downloading: false,
      mobileSheet: null,
    }),
}));

export { useTemplateStore };
