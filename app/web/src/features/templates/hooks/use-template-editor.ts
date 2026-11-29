"use client";

import { downloadTemplateImage } from "@templates/lib/download-template";
import { getFormat, getPreviewScale } from "@templates/lib/format-utils";
import {
  sendAllFieldsToIframe,
  sendFieldToIframe,
} from "@templates/lib/iframe-messaging";
import { useTemplateStore } from "@templates/store/templates-store";
import type { ImageMime } from "@templates/templates.types";
import { useEffect } from "react";

const useTemplateEditor = (templateId: string) => {
  const metadata = useTemplateStore((s) => s.metadata);
  const fields = useTemplateStore((s) => s.fields);
  const activeFormat = useTemplateStore((s) => s.activeFormat);
  const downloading = useTemplateStore((s) => s.downloading);
  const loadMetadata = useTemplateStore((s) => s.loadMetadata);
  const setField = useTemplateStore((s) => s.setField);
  const setActiveFormat = useTemplateStore((s) => s.setActiveFormat);
  const setDownloading = useTemplateStore((s) => s.setDownloading);
  const reset = useTemplateStore((s) => s.reset);

  useEffect(() => {
    let cancelled = false;
    fetch(`/templates/${templateId}/metadata.json`)
      .then((r) => r.json())
      .then((meta) => {
        if (!cancelled) loadMetadata(meta);
      });
    return () => {
      cancelled = true;
      reset();
    };
  }, [templateId, loadMetadata, reset]);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === "template-ready") {
        sendAllFieldsToIframe(useTemplateStore.getState().fields);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const handleFieldChange = (key: string, value: string) => {
    setField(key, value);
    sendFieldToIframe(key, value);
  };

  const handleDownload = async (mime: ImageMime) => {
    if (!metadata) return;
    setDownloading(true);
    try {
      await downloadTemplateImage({
        templateId,
        format: getFormat(activeFormat),
        mime,
      });
    } finally {
      setDownloading(false);
    }
  };

  const format = getFormat(activeFormat);
  const scale = getPreviewScale(format);

  return {
    metadata,
    fields,
    activeFormat,
    downloading,
    format,
    scale,
    setActiveFormat,
    handleFieldChange,
    handleDownload,
  };
};

export { useTemplateEditor };
