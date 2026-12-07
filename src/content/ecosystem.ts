/**
 * Ecosistema tecnológico.
 * `status: 'learning'` marca herramientas en formación continua (no aplicadas aún en proyectos).
 * Las claves `genAi` y `aiDev` se traducen desde el diccionario (ecosystem.tools).
 */
export type ToolStatus = 'applied' | 'learning';
export type GroupKey = 'business' | 'development' | 'ai' | 'infrastructure' | 'design' | 'learning';

export interface Tool {
  name: string;
  /** Si existe, el nombre se toma del diccionario. */
  i18nKey?: 'genAi' | 'aiDev';
  status: ToolStatus;
}

export interface ToolGroup {
  key: GroupKey;
  tools: Tool[];
}

const applied = (name: string, i18nKey?: Tool['i18nKey']): Tool => ({ name, i18nKey, status: 'applied' });

export const ecosystem: ToolGroup[] = [
  {
    key: 'business',
    tools: [applied('Excel'), applied('PowerPoint'), applied('Google Analytics'), applied('Google Tag Manager')],
  },
  {
    key: 'development',
    tools: [applied('TypeScript'), applied('React'), applied('Next.js'), applied('Node.js'), applied('PostgreSQL'), applied('Prisma')],
  },
  {
    key: 'ai',
    tools: [
      applied('Codex'),
      applied('Claude Code'),
      applied('IA generativa', 'genAi'),
      applied('Desarrollo asistido por IA', 'aiDev'),
      applied('Base44'),
      applied('Lovable'),
    ],
  },
  {
    key: 'infrastructure',
    tools: [applied('GitHub'), applied('Vercel'), applied('Neon')],
  },
  {
    key: 'design',
    tools: [
      applied('Figma'),
      applied('Adobe Illustrator'),
      applied('Adobe Photoshop'),
      applied('Adobe Express'),
      applied('Canva'),
      applied('GSAP'),
      applied('Framer Motion'),
      applied('Lenis'),
    ],
  },
  {
    key: 'learning',
    tools: [
      { name: 'Python', status: 'learning' },
      { name: 'SQL', status: 'learning' },
    ],
  },
];
