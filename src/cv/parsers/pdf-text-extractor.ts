import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

export async function extractPdfText(buffer: Buffer): Promise<string> {
  const data = new Uint8Array(buffer); // ✅ conversion Buffer -> Uint8Array

  const loadingTask = pdfjsLib.getDocument({ data });
  const pdf = await loadingTask.promise;

  let fullText = '';

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    const pageText = (content.items as any[])
      .map((item) => (item?.str ? item.str : ''))
      .filter(Boolean)
      .join(' ');

    fullText += pageText + '\n';
  }

  return fullText.trim();
}