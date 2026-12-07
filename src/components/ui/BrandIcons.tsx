import type { SVGProps } from 'react';

/**
 * Iconos de marca dibujados con el mismo lenguaje de trazo que Lucide
 * (Lucide no incluye logotipos de marcas).
 */
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="2.5" />
    <path d="M7.5 10.25v6.5M7.5 7.25v.01M11.25 16.75v-6.5M11.25 13c0-1.8 1.2-2.9 2.7-2.9 1.5 0 2.55 1 2.55 2.9v3.75" />
  </svg>
);

export const WhatsAppIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
    <path d="M9 8.5c.2-.5.6-.6 1-.6l.5 1.4-.6.8c.5 1.1 1.3 1.9 2.4 2.4l.8-.6 1.4.5c0 .4-.1.8-.6 1-1.9.7-5.4-2.7-4.9-4.9z" />
  </svg>
);

export const LinktreeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}>
    {/* Enlaces agrupados (sin forma de estrella): tres líneas que salen de un mismo tronco */}
    <path d="M12 21v-8M12 13H5V4M12 13h7V4M12 13V3" />
  </svg>
);
