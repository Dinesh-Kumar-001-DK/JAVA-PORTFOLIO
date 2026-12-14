/**
 * Converts a Google Drive share link into a direct image thumbnail URL,
 * or returns a regular image path / URL / data URL unchanged.
 */
export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('data:')) return trimmed;

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1200`;
  }

  const queryMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (queryMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${queryMatch[1]}&sz=w1200`;
  }

  return trimmed;
}

export const resolveCertificateImageUrl = resolveMediaUrl;

/**
 * Reads an image or document File into a base64 data URL with size validation.
 */
export function readFileAsDataUrl(file, maxSizeMB = 2) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      reject(
        new Error(
          `File is ${(file.size / (1024 * 1024)).toFixed(2)} MB. Please upload a file under ${maxSizeMB} MB or paste a Google Drive link instead.`
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read the selected file.'));
    reader.readAsDataURL(file);
  });
}
