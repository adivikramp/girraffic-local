const PREVIEW_IFRAME_ID = "preview";

const getPreviewIframe = (): HTMLIFrameElement | null => {
  return document.getElementById(PREVIEW_IFRAME_ID) as HTMLIFrameElement | null;
};

const sendFieldToIframe = (key: string, value: string): void => {
  getPreviewIframe()?.contentWindow?.postMessage(
    { type: "update-variable", variable: key, value },
    "*",
  );
};

const sendAllFieldsToIframe = (fields: Record<string, string>): void => {
  for (const [key, value] of Object.entries(fields)) {
    sendFieldToIframe(key, value);
  }
};

export {
  PREVIEW_IFRAME_ID,
  getPreviewIframe,
  sendFieldToIframe,
  sendAllFieldsToIframe,
};
