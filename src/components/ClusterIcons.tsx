import type { SVGProps } from "react";

const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// Everyday Medicine — stethoscope
export function IconEveryday(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 3v5a4 4 0 0 0 8 0V3" />
      <path d="M9 16a5 5 0 0 0 5 5h0a5 5 0 0 0 5-5v-2" />
      <circle cx="19" cy="11" r="2" />
    </svg>
  );
}

// Surgery (non-surgical & laser) — focused beam on target
export function IconSurgery(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="14" r="5" />
      <path d="M12 14h.01" />
      <path d="M12 2v3" />
      <path d="M5 7l1.8 1.8" />
      <path d="M19 7l-1.8 1.8" />
    </svg>
  );
}

// Skin & Hair — droplet + strands
export function IconSkinHair(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c3 3.5 5 6 5 8.5A5 5 0 0 1 7 11.5C7 9 9 6.5 12 3Z" />
      <path d="M9 19c.8-1 1.6-1.5 3-1.5s2.2.5 3 1.5" />
    </svg>
  );
}

// Diagnostics — lab flask / vial
export function IconDiagnostics(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9 3h6" />
      <path d="M10 3v5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8V3" />
      <path d="M7.5 14h9" />
    </svg>
  );
}

// Specialised Care — heart in hand
export function IconSpecialised(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 13v5a2 2 0 0 0 2 2h11a3 3 0 0 0 0-6h-4l-2-1.2" />
      <path d="M14 3.8c1.3-1.4 3.4-1 4.2.4.7 1.2.3 2.6-.7 3.6L14 11.7 10.5 7.8c-1-1-1.4-2.4-.7-3.6.8-1.4 2.9-1.8 4.2-.4Z" />
    </svg>
  );
}

export const clusterIcons: Record<string, (p: SVGProps<SVGSVGElement>) => JSX.Element> = {
  everyday: IconEveryday,
  surgery: IconSurgery,
  "skin-hair": IconSkinHair,
  diagnostics: IconDiagnostics,
  specialised: IconSpecialised,
};
