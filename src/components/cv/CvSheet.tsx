import { useEffect, useRef, useState, type RefObject } from "react";
import { QRCodeSVG } from "qrcode.react";

import portrait from "@/assets/sajad-portrait.png.asset.json";
import type { CvData } from "@/data/cv";

/**
 * The CV is drawn on a fixed 1357 x 1920 canvas (A4 proportions) and scaled
 * to an A4 sheet (794px = 210mm wide) or to the available width if narrower.
 * All positions in src/styles.css ("CV sheet" block) are in canvas pixels.
 */
export const CANVAS_WIDTH = 1357;
export const CANVAS_HEIGHT = 1920;
const A4_WIDTH = 794;

/**
 * Decorative curves. Each wave is its own <svg> whose single color comes from
 * a CSS class (see "cv-wave-*" in styles.css); `stops` are [offset, opacity]
 * pairs fading that color along the curve between x1 and x2.
 */
interface WaveSpec {
  id: string;
  tone: string;
  d: string;
  width: number;
  x1: number;
  x2: number;
  stops: [number, number][];
  front?: boolean;
}

const BACK_WAVES: WaveSpec[] = [
  {
    id: "peach",
    tone: "cv-wave-peach",
    d: "M110 708 C180 725 250 715 310 650 C360 595 400 545 445 545",
    width: 6,
    x1: 110,
    x2: 445,
    stops: [[0, 0], [0.35, 0.9], [1, 0.7]],
  },
  {
    id: "purple",
    tone: "cv-wave-purple",
    d: "M105 705 C170 690 200 548 258 548 C330 548 370 840 455 840 C485 840 500 828 520 815",
    width: 7,
    x1: 105,
    x2: 520,
    stops: [[0, 0], [0.3, 1], [1, 0.9]],
  },
  {
    id: "pink",
    tone: "cv-wave-pink",
    d: "M840 440 C870 380 910 345 960 345 C1040 345 1090 450 1150 490 C1190 515 1230 530 1270 520",
    width: 6,
    x1: 840,
    x2: 1270,
    stops: [[0, 0.9], [0.7, 0.7], [1, 0]],
  },
  {
    id: "cyan",
    tone: "cv-wave-cyan",
    d: "M868 775 C960 790 1010 700 1060 580 C1100 480 1120 432 1158 432 C1200 432 1230 480 1265 510",
    width: 9,
    x1: 868,
    x2: 1265,
    stops: [[0, 0.9], [0.82, 1], [1, 0]],
  },
  {
    id: "periwinkle",
    tone: "cv-wave-periwinkle",
    d: "M868 775 C960 790 1010 700 1060 580",
    width: 9,
    x1: 868,
    x2: 1010,
    stops: [[0, 0.95], [0.5, 0.6], [1, 0]],
  },
];

const FRONT_WAVE: WaveSpec = {
  id: "red",
  tone: "cv-wave-red",
  d: "M460 540 C520 560 560 768 648 768 C740 768 790 560 842 438",
  width: 7,
  x1: 460,
  x2: 845,
  stops: [[0, 0.5], [0.25, 1], [0.8, 1], [1, 0.35]],
  front: true,
};

function Wave({ id, tone, d, width, x1, x2, stops, front }: WaveSpec) {
  return (
    <svg
      className={`cv-waves ${front ? "cv-waves-front" : "cv-waves-back"} ${tone}`}
      viewBox="0 0 1357 1920"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`cv-g-${id}`} gradientUnits="userSpaceOnUse" x1={x1} y1="0" x2={x2} y2="0">
          {stops.map(([offset, opacity]) => (
            <stop key={offset} offset={offset} stopColor="currentColor" stopOpacity={opacity} />
          ))}
        </linearGradient>
        <filter id={`cv-soft-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={front ? 0.6 : 1.6} />
        </filter>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#cv-g-${id})`}
        strokeWidth={width}
        strokeLinecap="round"
        filter={`url(#cv-soft-${id})`}
      />
    </svg>
  );
}

export function CvSheet({ data, canvasRef }: { data: CvData; canvasRef?: RefObject<HTMLElement | null> }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(A4_WIDTH / CANVAS_WIDTH);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const update = () => setScale(frame.clientWidth / CANVAS_WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const { contact, experience } = data;

  return (
    <div ref={frameRef} className="cv-frame">
      <article ref={canvasRef} className="cv-canvas" style={{ zoom: scale }} aria-label={`${data.firstName} ${data.lastName} — CV`}>
        {/* ---------- Header ---------- */}
        <p className="cv-greeting">{data.greeting}</p>
        <h1 className="cv-name">
          <span className="cv-first">{data.firstName}</span>
          <span className="cv-last">
            {data.lastName}
            <span className="cv-dot">.</span>
          </span>
        </h1>

        {/* ---------- Portrait and artwork ---------- */}
        <svg className="cv-arrow" viewBox="0 0 82 93" aria-hidden="true">
          <path d="M6 0h70a6 6 0 0 1 6 6v81a6 6 0 0 1-6 6H64a6 6 0 0 1-6-6V40L29 66a6 6 0 0 1-8 0l-7-9a6 6 0 0 1 1-8l27-26H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6Z" />
        </svg>

        {BACK_WAVES.map((wave) => (
          <Wave key={wave.id} {...wave} />
        ))}

        <div className="cv-glow" aria-hidden="true" />
        <img
          className="cv-portrait"
          src={portrait.url}
          alt={`Portrait of ${data.firstName} ${data.lastName}`}
          fetchPriority="high"
        />

        <Wave {...FRONT_WAVE} />

        <p className="cv-pillar cv-pillar-left">{data.pillars.left}</p>
        <p className="cv-pillar cv-pillar-right">{data.pillars.right}</p>
        <div className="cv-beam" aria-hidden="true" />
        <svg className="cv-marker" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 4c6 0 8 5 13 6s10 0 12 6-2 9-1 14 5 8 3 14-8 6-11 10-3 9-9 9-7-4-12-5-10 1-13-4-1-9-3-14-6-8-4-14 8-6 11-10 2-9 7-11 3-1 7-1Z" />
          <path fill="currentColor" stroke="none" d="M25 22c0-3 3-5 6-4l14 8c3 2 3 6 0 8l-12 9c-3 2-7 0-7-3Z" />
        </svg>

        {/* ---------- Summary and roles ---------- */}
        <p className="cv-summary">{data.summary}</p>
        <ul className="cv-roles">
          {data.roles.map((role) => (
            <li key={role} className="cv-role">
              <span>{role}</span>
            </li>
          ))}
        </ul>

        {/* ---------- Experience ---------- */}
        <section className="cv-experience">
          <header className="cv-section-head">
            <span className="cv-section-number">{experience.number}</span>
            <h2>{experience.heading}</h2>
            <span className="cv-rule" />
          </header>
          <div className="cv-columns">
            {experience.items.map((item) => (
              <div key={item.period + item.company} className="cv-column">
                <p className="cv-period">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="cv-company">{item.company}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <footer className="cv-contact">
          <dl>
            <div className="cv-contact-email">
              <dt>Email</dt>
              <dd>{contact.email}</dd>
            </div>
            <div className="cv-contact-phone">
              <dt>Phone</dt>
              <dd>{contact.phone}</dd>
            </div>
            <div className="cv-contact-location">
              <dt>Location</dt>
              <dd>{contact.location}</dd>
            </div>
            <div className="cv-contact-portfolio">
              <dt>Portfolio</dt>
              <dd>{contact.portfolio.label}</dd>
            </div>
          </dl>
          <div className="cv-qr">
            <QRCodeSVG value={contact.portfolio.url} size={64} level="M" marginSize={0} title="Portfolio QR code" />
          </div>
        </footer>
      </article>
    </div>
  );
}
