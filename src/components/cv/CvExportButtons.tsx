import { useState, type RefObject } from "react";
import { Download, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

type Format = "pdf" | "jpeg";

const LABELS: Record<Format, string> = { pdf: "PDF", jpeg: "JPEG" };

export function CvExportButtons({
  canvasRef,
  fileName,
}: {
  canvasRef: RefObject<HTMLElement | null>;
  fileName: string;
}) {
  const [busy, setBusy] = useState<Format | null>(null);
  const [ready, setReady] = useState<Partial<Record<Format, Blob>>>({});
  const [error, setError] = useState<string | null>(null);

  const handle = async (format: Format) => {
    const exporter = await import("./cv-export");
    const name = `${fileName}.${format === "pdf" ? "pdf" : "jpg"}`;
    // A file that is already prepared saves straight away (needed on iPhone).
    const prepared = ready[format];
    if (prepared) {
      exporter.downloadBlob(prepared, name);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    setBusy(format);
    setError(null);
    try {
      const blob =
        format === "pdf" ? await exporter.exportCvPdf(canvas) : await exporter.exportCvJpeg(canvas);
      setReady((current) => ({ ...current, [format]: blob }));
      exporter.downloadBlob(blob, name);
    } catch (cause) {
      console.error(cause);
      setError("The file could not be created. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="cv-toolbar">
      {error ? (
        <p role="alert" className="mr-auto self-center text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {(["pdf", "jpeg"] as const).map((format) => (
        <Button
          key={format}
          variant={format === "pdf" ? "default" : "outline"}
          disabled={busy !== null}
          onClick={() => void handle(format)}
        >
          {busy === format ? <Loader2 className="animate-spin" /> : <Download />}
          {busy === format ? `Preparing ${LABELS[format]}…` : `Download ${LABELS[format]}`}
        </Button>
      ))}
    </div>
  );
}
