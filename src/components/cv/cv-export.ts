/**
 * Browser-only export of the CV canvas. Both formats are rendered from the
 * live page, so whatever src/data/cv.ts says is what gets exported.
 * The heavy libraries are imported on demand, only when the visitor exports.
 */
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./CvSheet";

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const MM_PER_PX = A4_WIDTH_MM / CANVAS_WIDTH;

/**
 * Runs `task` on a full-size (unscaled) copy of the CV placed off-screen, so
 * the export is laid out at exact canvas pixels whatever the screen size.
 */
async function withFullSizeCopy<T>(canvas: HTMLElement, task: (copy: HTMLElement) => Promise<T>) {
  const holder = document.createElement("div");
  holder.style.cssText = `position:fixed;left:-${CANVAS_WIDTH * 2}px;top:0;width:${CANVAS_WIDTH}px;height:${CANVAS_HEIGHT}px;pointer-events:none;`;
  holder.setAttribute("aria-hidden", "true");
  const copy = canvas.cloneNode(true) as HTMLElement;
  copy.style.zoom = "1";
  holder.appendChild(copy);
  document.body.appendChild(holder);
  try {
    await document.fonts.ready;
    await Promise.all(Array.from(copy.querySelectorAll("img"), (img) => img.decode().catch(() => undefined)));
    return await task(copy);
  } finally {
    holder.remove();
  }
}

async function renderJpegDataUrl(copy: HTMLElement, scale: number): Promise<string> {
  const { domToJpeg } = await import("modern-screenshot");
  const options = { width: CANVAS_WIDTH, height: CANVAS_HEIGHT, scale, quality: 0.95 };
  // Safari can skip images on the first pass; a warm-up render avoids that.
  await domToJpeg(copy, { ...options, scale: 1 });
  return domToJpeg(copy, options);
}

export function exportCvJpeg(canvas: HTMLElement): Promise<Blob> {
  return withFullSizeCopy(canvas, async (copy) => {
    const dataUrl = await renderJpegDataUrl(copy, 2);
    return (await fetch(dataUrl)).blob();
  });
}

export function exportCvPdf(canvas: HTMLElement): Promise<Blob> {
  return withFullSizeCopy(canvas, async (copy) => {
    const dataUrl = await renderJpegDataUrl(copy, 3);
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    pdf.addImage(dataUrl, "JPEG", 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM);

    // Invisible text layer on top of the image, so the PDF stays searchable,
    // copyable and readable by applicant-tracking systems.
    const origin = copy.getBoundingClientRect();
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent?.replace(/\s+/g, " ").trim();
      const parent = node.parentElement;
      if (!text || !parent || parent.closest("svg")) continue;
      range.selectNodeContents(node);
      const rect = range.getClientRects()[0];
      if (!rect) continue;
      const style = getComputedStyle(parent);
      const fontPx = parseFloat(style.fontSize) || 16;
      const shown = style.textTransform === "uppercase" ? text.toUpperCase() : text;
      pdf.setFontSize(fontPx * MM_PER_PX * (72 / 25.4));
      pdf.text(
        shown.replace(/[’‘]/g, "'"),
        (rect.left - origin.left) * MM_PER_PX,
        (rect.top - origin.top + fontPx) * MM_PER_PX,
        { renderingMode: "invisible" },
      );
    }

    return pdf.output("blob");
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
