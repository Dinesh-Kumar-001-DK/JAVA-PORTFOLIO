/**
 * Converts a Google Drive share link into a direct image thumbnail URL,
 * or returns a regular image path / URL unchanged.
 */
export function resolveCertificateImageUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  // Match https://drive.google.com/file/d/<FILE_ID>/view...
  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w1200`;
  }

  // Match https://drive.google.com/open?id=<FILE_ID> or uc?id=<FILE_ID>
  const queryMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (queryMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${queryMatch[1]}&sz=w1200`;
  }

  return trimmed;
}
