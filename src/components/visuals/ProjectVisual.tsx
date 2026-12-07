import Image from 'next/image';
import type { Project } from '@/content/projects';

/**
 * Visual de proyecto. Si existe `media.cover` muestra la imagen real;
 * si no, una composición abstracta provisional (no simula evidencia del proyecto).
 */
export function ProjectVisual({
  project,
  alt,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  large = false,
}: {
  project: Project;
  alt: string;
  priority?: boolean;
  sizes?: string;
  large?: boolean;
}) {
  if (project.media?.cover) {
    return <Image src={project.media.cover} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />;
  }

  const initials = project.name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <div role="img" aria-label={alt} className="absolute inset-0 overflow-hidden bg-graphite">
      <Composition variant={project.visual} />
      <div className="scanlines absolute inset-0 opacity-40" />
      <span
        aria-hidden="true"
        className={`absolute bottom-[-0.12em] right-[0.06em] font-sans font-semibold leading-none tracking-[-0.06em] text-paper/[0.08] ${
          large ? 'text-[clamp(8rem,22vw,22rem)]' : 'text-[clamp(6rem,12vw,11rem)]'
        }`}
      >
        {initials}
      </span>
    </div>
  );
}

function Composition({ variant }: { variant: Project['visual'] }) {
  switch (variant) {
    case 'grid':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(140deg,#140a1c_0%,#050505_55%,#1a0510_100%)]" />
          <div className="grid-lines absolute inset-0 bg-[size:56px_56px] opacity-70 [mask-image:linear-gradient(120deg,#000,transparent_80%)]" />
          <div className="absolute left-[12%] top-[18%] h-[46%] w-[38%] border border-rose/50 bg-[linear-gradient(160deg,rgb(202_18_97/0.25),transparent)]" />
          <div className="absolute left-[30%] top-[34%] h-[40%] w-[46%] border border-paper/15 bg-ink/40 backdrop-blur-sm" />
          <div className="absolute inset-x-0 top-[62%] h-px bg-[linear-gradient(90deg,transparent,#ca1261,transparent)]" />
        </>
      );
    case 'waves':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0c0611,#050505)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="wv" x1="0" x2="1">
                <stop offset="0" stopColor="#8c20ae" stopOpacity="0" />
                <stop offset="0.5" stopColor="#d14385" />
                <stop offset="1" stopColor="#8c20ae" stopOpacity="0" />
              </linearGradient>
            </defs>
            {Array.from({ length: 14 }).map((_, i) => (
              <path
                key={i}
                d={`M0 ${150 + i * 4} C 100 ${90 + i * 6}, 200 ${210 - i * 3}, 400 ${140 + i * 5}`}
                fill="none"
                stroke="url(#wv)"
                strokeWidth="0.8"
                opacity={0.2 + (i % 4) * 0.15}
              />
            ))}
          </svg>
        </>
      );
    case 'bars':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(200deg,#18061a,#050505_60%)]" />
          <div className="absolute inset-x-[10%] bottom-[16%] top-[22%] flex items-end gap-[3%]">
            {[38, 62, 48, 84, 56, 92, 70, 100].map((h, i) => (
              <span
                key={i}
                className="flex-1 bg-[linear-gradient(0deg,rgb(140_32_174/0.15),rgb(209_67_133/0.75))]"
                style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }}
              />
            ))}
          </div>
          <div className="absolute inset-x-[10%] bottom-[16%] h-px bg-paper/30" />
        </>
      );
    case 'orbit-lines':
      // Trayectorias lineales en rombo (trazos finos), sin esferas ni rellenos.
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#120818,#050505_60%)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="ob" x1="0" x2="1">
                <stop offset="0" stopColor="#8c20ae" />
                <stop offset="1" stopColor="#d14385" />
              </linearGradient>
            </defs>
            <g transform="translate(220 150) scale(1 0.34)">
              {[0, 1, 2, 3, 4].map((i) => {
                const r = 60 + i * 30;
                return (
                  <rect
                    key={i}
                    x={-r}
                    y={-r}
                    width={r * 2}
                    height={r * 2}
                    fill="none"
                    stroke="url(#ob)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    opacity={0.8 - i * 0.13}
                    transform={`rotate(${45 + i * 5})`}
                  />
                );
              })}
            </g>
            <line x1="0" y1="150" x2="400" y2="150" stroke="rgb(245 245 245 / 0.15)" />
          </svg>
        </>
      );
    case 'type':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(120deg,#1a0612,#050505_55%,#10061a)]" />
          <span className="absolute left-[8%] top-[8%] font-serif text-[clamp(4rem,9vw,8rem)] italic leading-none text-paper/80">Aa</span>
          <span className="absolute left-[8%] right-[8%] top-[52%] h-px bg-paper/20" />
          <span className="absolute left-[8%] right-[30%] top-[58%] h-px bg-[linear-gradient(90deg,#ca1261,transparent)]" />
          <span className="label absolute left-[8%] top-[64%] text-mute">Editorial · Identity</span>
        </>
      );
    case 'scan':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#07060d,#120717)]" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(245_245_245/0.06)_0_1px,transparent_1px_24px)]" />
          <div className="absolute inset-y-0 left-[56%] w-px bg-[linear-gradient(180deg,transparent,#d14385,transparent)] shadow-[0_0_18px_#ca1261]" />
          <div className="absolute left-[14%] top-[24%] h-[18%] w-[30%] border border-paper/20" />
          <div className="absolute left-[24%] top-[48%] h-[22%] w-[44%] border border-rose/40" />
        </>
      );
    case 'steps':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#0e0e10,#050505)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 250 H80 V210 H160 V165 H240 V120 H320 V70 H400" fill="none" stroke="#d14385" strokeWidth="1.4" />
            <path d="M0 270 H80 V235 H160 V195 H240 V160 H320 V120 H400" fill="none" stroke="rgb(245 245 245 / 0.25)" strokeWidth="1" />
            {[80, 160, 240, 320].map((x) => (
              <line key={x} x1={x} x2={x} y1="0" y2="300" stroke="rgb(245 245 245 / 0.06)" />
            ))}
          </svg>
        </>
      );
    case 'horizon':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#1a0718_55%,#8c20ae_100%)] opacity-90" />
          <div className="absolute inset-x-0 top-[58%] h-px bg-[linear-gradient(90deg,transparent,#f5f5f5,transparent)] opacity-70" />
          <div className="absolute inset-x-0 top-[58%] bottom-0 bg-[repeating-linear-gradient(0deg,rgb(5_5_5/0.5)_0_2px,transparent_2px_10px)]" />
        </>
      );
    case 'frame':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(140deg,#121212,#050505)]" />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute border border-paper/15"
              style={{ inset: `${10 + i * 9}% ${8 + i * 7}%`, borderColor: i === 1 ? 'rgb(209 67 133 / 0.6)' : undefined }}
            />
          ))}
        </>
      );
    case 'monogram':
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(120deg,#2a0b26,#050505_60%)]" />
          <div className="absolute left-[10%] top-[12%] grid h-[52%] aspect-square place-items-center border border-paper/25">
            <span className="font-serif text-[clamp(3rem,7vw,6rem)] italic leading-none text-paper/85">M</span>
          </div>
          <div className="absolute left-[10%] top-[70%] flex gap-2">
            {['#8c20ae', '#ca1261', '#d14385', '#f5f5f5', '#111111'].map((c) => (
              <span key={c} className="h-4 w-8 border border-paper/10" style={{ background: c }} />
            ))}
          </div>
        </>
      );
    case 'diagonal':
    default:
      return (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#8c20ae_0%,#3a0a2a_28%,#050505_60%)] opacity-80" />
          <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgb(245_245_245/0.07)_0_1px,transparent_1px_22px)]" />
          <div className="absolute -left-[10%] top-[60%] h-px w-[130%] -rotate-[24deg] bg-[linear-gradient(90deg,transparent,#d14385,transparent)]" />
        </>
      );
  }
}
