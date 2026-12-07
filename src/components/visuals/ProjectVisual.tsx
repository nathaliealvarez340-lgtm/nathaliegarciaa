import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Project } from '@/content/projects';

/**
 * Visual de proyecto. Si existe `media.cover` muestra la imagen real;
 * si no, una composición provisional (arquitectónica, sin simular capturas ni evidencia del proyecto).
 * Todas usan la misma paleta corta: negro, grafito, borgoña/ciruela y granate como acento.
 */
export function ProjectVisual({
  project,
  alt,
  priority = false,
  sizes = '(min-width: 1024px) 60vw, 100vw',
}: {
  project: Project;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (project.media?.cover) {
    return <Image src={project.media.cover} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />;
  }

  return (
    <div role="img" aria-label={alt} className="absolute inset-0 overflow-hidden bg-carbon">
      <Composition variant={project.visual} name={project.name} />
      <span aria-hidden="true" className="label absolute left-[5%] top-[6%] text-mineral/55">
        {project.name}
      </span>
    </div>
  );
}

const L = 'rgb(236 234 228 / 0.16)';
const L2 = 'rgb(236 234 228 / 0.4)';
const G = '#b0234f';

function Composition({ variant, name }: { variant: Project['visual']; name: string }) {
  switch (variant) {
    case 'grid':
      // Retícula de planos industriales con un módulo destacado.
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0e0e10" />
          {Array.from({ length: 21 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 20} x2={i * 20} y1="0" y2="250" stroke={L} strokeWidth="0.5" />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`h${i}`} y1={i * 20} y2={i * 20} x1="0" x2="400" stroke={L} strokeWidth="0.5" />
          ))}
          <rect x="60" y="60" width="120" height="100" fill="none" stroke={L2} />
          <rect x="200" y="60" width="140" height="60" fill="#18181b" stroke={L2} />
          <rect x="200" y="140" width="60" height="60" fill={G} />
          <rect x="280" y="140" width="60" height="60" fill="none" stroke={L2} />
          <line x1="60" y1="200" x2="180" y2="200" stroke={L2} strokeDasharray="2 4" />
        </svg>
      );
    case 'orbit-lines':
      // Sistema: cuadros concéntricos girados (trazos rectos, sin esferas).
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#211320" />
          <g transform="translate(250 125)">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const r = 24 + i * 22;
              return <rect key={i} x={-r} y={-r} width={r * 2} height={r * 2} fill="none" stroke={i === 2 ? G : L2} strokeWidth={i === 2 ? 1.6 : 0.8} transform={`rotate(${i * 9})`} />;
            })}
          </g>
          <line x1="0" y1="125" x2="400" y2="125" stroke={L} />
        </svg>
      );
    case 'bars':
      // Recinto de eventos: escenario enmarcado y filas de aforo en perspectiva.
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#3a0c1d" />
          <rect x="110" y="40" width="180" height="70" fill="#070708" stroke={L2} />
          <line x1="110" y1="110" x2="290" y2="110" stroke="#e0628c" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const y = 128 + i * (10 + i * 2);
            const w = 200 + i * 34;
            return <line key={i} x1={200 - w / 2} x2={200 + w / 2} y1={y} y2={y} stroke={i === 3 ? '#eceae4' : L2} strokeWidth={i === 3 ? 1.4 : 0.8} />;
          })}
        </svg>
      );
    case 'scan':
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#070708" />
          {Array.from({ length: 40 }).map((_, i) => (
            <line key={i} x1={i * 10} x2={i * 10} y1="0" y2="250" stroke={L} strokeWidth="0.5" />
          ))}
          <rect x="70" y="60" width="130" height="50" fill="none" stroke={L2} />
          <rect x="120" y="130" width="190" height="70" fill="none" stroke={G} />
          <line x1="232" x2="232" y1="0" y2="250" stroke="#e0628c" strokeWidth="1.2" />
        </svg>
      );
    case 'diagonal':
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#18181b" />
          {Array.from({ length: 30 }).map((_, i) => (
            <line key={i} x1={i * 22 - 250} y1="250" x2={i * 22} y2="0" stroke={L} strokeWidth="0.6" />
          ))}
          <path d="M0 250 L250 0 H400 V250 Z" fill="#070708" opacity="0.6" />
          <line x1="0" y1="250" x2="250" y2="0" stroke={G} strokeWidth="2" />
        </svg>
      );
    case 'rhythm':
      // Pulso de entrenamiento: barras finas con espaciado variable.
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0e0e10" />
          {[6, 10, 4, 14, 6, 22, 8, 12, 4, 18, 6, 10, 26, 6, 12].reduce<{ x: number; els: ReactNode[] }>(
            (acc, gap, i) => {
              const x = acc.x + gap;
              acc.els.push(<rect key={i} x={x} y={i % 5 === 2 ? 50 : 80} width={i % 5 === 2 ? 4 : 2} height={i % 5 === 2 ? 150 : 90} fill={i % 5 === 2 ? G : L2} />);
              acc.x = x + 14;
              return acc;
            },
            { x: 40, els: [] },
          ).els}
        </svg>
      );
    case 'type':
      return (
        <div className="absolute inset-0 bg-graphite">
          <span className="wide absolute bottom-[8%] left-[5%] text-[clamp(4rem,9vw,8rem)] font-semibold leading-none tracking-[-0.04em] text-mineral">Aa</span>
          <span className="absolute inset-x-[5%] top-[46%] h-px bg-mineral/20" />
          <span className="absolute left-[5%] top-[46%] h-[3px] w-[22%] bg-garnet" />
        </div>
      );
    case 'horizon':
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#070708" />
              <stop offset="1" stopColor="#3a0c1d" />
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#hz)" />
          <line x1="0" y1="150" x2="400" y2="150" stroke="#eceae4" strokeWidth="0.8" opacity="0.7" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1="200" y1="150" x2={-200 + i * 100} y2="250" stroke={L} />
          ))}
        </svg>
      );
    case 'monogram': {
      const initials = name
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      return (
        <div className="absolute inset-0 bg-burgundy">
          <div className="absolute left-[8%] top-[18%] grid aspect-square h-[56%] place-items-center border border-mineral/35">
            <span className="wide text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none text-mineral">{initials}</span>
          </div>
          <div className="absolute bottom-[12%] left-[8%] flex gap-1.5">
            {['#070708', '#18181b', '#a9acb3', '#eceae4', '#b0234f'].map((c) => (
              <span key={c} className="h-3 w-7 border border-mineral/15" style={{ background: c }} />
            ))}
          </div>
        </div>
      );
    }
    case 'steps':
      return (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0e0e10" />
          {[80, 160, 240, 320].map((x) => (
            <line key={x} x1={x} x2={x} y1="0" y2="250" stroke={L} />
          ))}
          <path d="M0 210 H80 V175 H160 V140 H240 V105 H320 V60 H400" fill="none" stroke="#eceae4" strokeWidth="1.2" />
          <path d="M0 230 H80 V200 H160 V170 H240 V140 H320 V105 H400" fill="none" stroke={G} strokeWidth="1.2" />
        </svg>
      );
    case 'frame':
    default:
      return (
        <div className="absolute inset-0 bg-plum">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute border"
              style={{ inset: `${12 + i * 9}% ${10 + i * 8}%`, borderColor: i === 1 ? G : 'rgb(236 234 228 / 0.22)' }}
            />
          ))}
        </div>
      );
  }
}
