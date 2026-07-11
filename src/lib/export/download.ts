export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function downloadText(content: string, filename: string, mimeType: string): void {
  downloadBlob(new Blob([content], { type: `${mimeType};charset=utf-8` }), filename);
}

export function downloadBuffer(
  buffer: ArrayBuffer | Uint8Array,
  filename: string,
  mimeType: string
): void {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  downloadBlob(new Blob([bytes as BlobPart], { type: mimeType }), filename);
}
