import type { Localized } from '@/i18n/config';

/**
 * Trayectoria profesional y empresarial.
 * Regla editorial: no añadir fechas, cargos, títulos ni resultados que no estén confirmados.
 * Para agregar una etapa, añade un objeto al arreglo (se muestra en este orden).
 */
export type JourneyKind = 'venture' | 'education' | 'experience' | 'institutional';

export interface JourneyItem {
  id: string;
  name: string;
  kind: JourneyKind;
  /** Fecha confirmada (opcional). Solo MAIA tiene fecha confirmada. */
  founded?: boolean;
  role?: Localized;
  body: Localized;
  activities?: Localized<string[]>;
  /** Proyecto relacionado en el portafolio (slug). */
  project?: string;
}

export const journey: JourneyItem[] = [
  {
    id: 'fagren-one',
    name: 'FAGREN ONE',
    kind: 'venture',
    role: {
      es: 'Primer emprendimiento',
      en: 'First venture',
      it: 'Prima impresa',
    },
    body: {
      es: 'Mi primer emprendimiento, concebido originalmente como una consultoría. Representó el inicio de mi interés por el desarrollo empresarial, la estrategia y la construcción de soluciones propias.',
      en: 'My first venture, originally conceived as a consultancy. It marked the beginning of my interest in business development, strategy and building my own solutions.',
      it: "La mia prima impresa, nata originariamente come società di consulenza. Ha segnato l'inizio del mio interesse per lo sviluppo d'impresa, la strategia e la costruzione di soluzioni proprie.",
    },
  },
  {
    id: 'maia',
    name: 'MAIA',
    kind: 'venture',
    founded: true,
    role: { es: 'Fundadora', en: 'Founder', it: 'Fondatrice' },
    body: {
      es: 'MAIA representa la evolución de mi visión emprendedora hacia un modelo multidisciplinario que conecta estrategia empresarial, tecnología y creatividad.',
      en: 'MAIA represents the evolution of my entrepreneurial vision into a multidisciplinary model that connects business strategy, technology and creativity.',
      it: "MAIA rappresenta l'evoluzione della mia visione imprenditoriale verso un modello multidisciplinare che unisce strategia d'impresa, tecnologia e creatività.",
    },
    activities: {
      es: [
        'Estrategia empresarial',
        'Desarrollo de plataformas digitales',
        'Identidad corporativa',
        'Posicionamiento de marca',
        'Desarrollo de productos tecnológicos',
        'Innovación',
        'Comunicación visual',
      ],
      en: [
        'Business strategy',
        'Digital platform development',
        'Corporate identity',
        'Brand positioning',
        'Technology product development',
        'Innovation',
        'Visual communication',
      ],
      it: [
        "Strategia d'impresa",
        'Sviluppo di piattaforme digitali',
        'Identità aziendale',
        'Posizionamento del brand',
        'Sviluppo di prodotti tecnologici',
        'Innovazione',
        'Comunicazione visiva',
      ],
    },
  },
  {
    id: 'tec',
    name: 'Tecnológico de Monterrey',
    kind: 'education',
    role: {
      es: 'Estrategia y Transformación de Negocios',
      en: 'Business Strategy and Transformation',
      it: 'Strategia e Trasformazione del Business',
    },
    body: {
      es: 'Formación profesional en Estrategia y Transformación de Negocios.',
      en: 'Professional education in Business Strategy and Transformation.',
      it: 'Formazione professionale in Strategia e Trasformazione del Business.',
    },
  },
  {
    id: 'suut',
    name: 'SUUT',
    kind: 'experience',
    project: 'suut',
    body: {
      es: 'Experiencia en administración, gestión operativa, atención a clientes, seguimiento de procesos y desarrollo de presencia digital.',
      en: 'Experience in administration, operations management, customer service, process follow-up and digital presence development.',
      it: 'Esperienza in amministrazione, gestione operativa, assistenza clienti, monitoraggio dei processi e sviluppo della presenza digitale.',
    },
  },
  {
    id: 'coparmex',
    name: 'COPARMEX',
    kind: 'institutional',
    project: 'coparmex',
    role: {
      es: 'Vicepresidenta de un capítulo universitario',
      en: 'Vice President of a university chapter',
      it: 'Vicepresidente di un capitolo universitario',
    },
    body: {
      es: 'Participación en gestión organizacional, liderazgo colaborativo, procesos de talento e iniciativas digitales.',
      en: 'Involvement in organizational management, collaborative leadership, talent processes and digital initiatives.',
      it: 'Partecipazione alla gestione organizzativa, alla leadership collaborativa, ai processi di gestione dei talenti e alle iniziative digitali.',
    },
  },
];
