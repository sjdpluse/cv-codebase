import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";

import { CvExportButtons } from "@/components/cv/CvExportButtons";
import { CvSheet } from "@/components/cv/CvSheet";
import { cv } from "@/data/cv";

const title = "Sajad Ali Mohammadi — Project Manager & Software Developer";
const description =
  "CV of Sajad Ali Mohammadi, a Project Manager and Software Developer based in Kabul, Afghanistan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const canvasRef = useRef<HTMLElement>(null);
  const fileName = `${cv.firstName} ${cv.lastName} CV`.replace(/\s+/g, "-");

  return (
    <main className="cv-stage">
      <CvExportButtons canvasRef={canvasRef} fileName={fileName} />
      <CvSheet data={cv} canvasRef={canvasRef} />
    </main>
  );
}
