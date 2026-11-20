import { RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../data/portfolioData';

export async function triggerResumeDownload(): Promise<void> {
  try {
    const response = await fetch(RESUME_PDF_PATH);
    if (!response.ok) {
      throw new Error('Failed to fetch resume file');
    }
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = RESUME_DOWNLOAD_FILENAME;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    const fallbackAnchor = document.createElement('a');
    fallbackAnchor.href = RESUME_PDF_PATH;
    fallbackAnchor.download = RESUME_DOWNLOAD_FILENAME;
    document.body.appendChild(fallbackAnchor);
    fallbackAnchor.click();
    document.body.removeChild(fallbackAnchor);
  }
}
