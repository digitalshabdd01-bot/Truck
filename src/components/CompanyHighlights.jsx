import { useEffect, useRef, useState } from "react";
import "./CompanyHighlights.css";
const facts = [
  {
    number: 20,
    
    label: "Years of Experience",
    detail: "Built on the road",
    icon: "award",
  },
  {
    number: 14,
    suffix: "+",
    label: "Coverage Locations",
    detail: "Across Western Canada and America",
    icon: "pin",
  },
  {
    number: 2,
    suffix: "",
    label: "Countries Served",
    detail: "Canada + United States",
    icon: "globe",
  },
  {
    number: 5,
    suffix: "",
    label: "Freight Solutions",
    detail: "One connected team",
    icon: "truck",
  },
];
function MetricIcon({ kind }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "award" ? (
        <>
          <circle cx="24" cy="18" r="12" />
          <path d="m24 10 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
          <path d="m15 28-5 14 10-4 4 5 4-5 10 4-5-14" />
        </>
      ) : kind === "pin" ? (
        <>
          <path d="M24 43S8 27 8 17a16 16 0 1 1 32 0c0 10-16 26-16 26Z" />
          <circle cx="24" cy="17" r="6" />
        </>
      ) : kind === "globe" ? (
        <>
          <circle cx="24" cy="24" r="19" />
          <ellipse cx="24" cy="24" rx="9" ry="19" />
          <path d="M5 24h38M9 13h30M9 35h30" />
        </>
      ) : (
        <>
          <path d="M4 9h27v26H4zM31 16h7l7 9v10H31M34 20h4l4 5h-8z" />
          <circle cx="12" cy="36" r="4" fill="white" />
          <circle cx="37" cy="36" r="4" fill="white" />
        </>
      )}
    </svg>
  );
}
export default function CompanyHighlights() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / 1200);
          setProgress(1 - Math.pow(1 - p, 3));
          if (p < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section
      className="pthl-section"
      aria-label="Pillars Transport in numbers"
      ref={ref}
    >
      <div className="pthl-wrap">
        <div className="pthl-heading">
          <span className="pthl-kicker">THE PILLARS STANDARD</span>
          <h2>Moving business forward.</h2>
          <p>
            Industry experience, regional expertise and coordinated freight capabilities—supported by a team committed to dependable service.
          </p>
        </div>
        <div className="pthl-grid">
          {facts.map(({ number, suffix, label, detail, icon }, index) => (
            <div
              className="pthl-metric"
              style={{ "--metric-delay": index * 110 + "ms" }}
              key={label}
            >
              <div className="pthl-metric-top">
                <span className="pthl-index">0{index + 1}</span>
                <span className="pthl-icon-wrap">
                  <MetricIcon kind={icon} />
                </span>
              </div>
              <span className="pthl-number" aria-hidden="true">
                {Math.round(number * progress)}
                {suffix}
              </span>
              <span className="pthl-sr">
                {number}
                {suffix}
              </span>
              <span className="pthl-label">{label}</span>
              <span className="pthl-detail">{detail}</span>
              {icon === "award" ? (
                <a className="pthl-card-target" href="#/about" aria-label="Years of Experience — About Us" />
              ) : (
                <button
                  className="pthl-card-target"
                  type="button"
                  aria-label={label + (icon === "truck" ? " — Our Services" : " — Coverage Map")}
                  onClick={() => {
                    const heading = document.getElementById(icon === "truck" ? "pth-solutions-title" : "pts-title");
                    if (!heading) return;
                    const section = heading.closest("section") || heading;
                    section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
                    heading.setAttribute("tabindex", "-1");
                    heading.focus({ preventScroll: true });
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
