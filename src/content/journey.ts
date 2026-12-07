import type { Locale, Localized } from '@/i18n/config';

/**
 * Trayectoria profesional y empresarial.
 * Regla editorial: no añadir fechas, cargos, títulos ni resultados que no estén confirmados.
 * Para agregar una etapa, añade un objeto al arreglo (se muestra en este orden).
 * Cada capítulo tiene su propia composición visual en src/components/trajectory/Chapters.tsx (por `id`).
 */
export type JourneyKind = 'venture' | 'education' | 'experience' | 'institutional' | 'future';

export interface JourneyItem {
  id: string;
  name: string;
  /** Nombre traducido (solo para capítulos que no son nombres propios). */
  nameLocalized?: Localized;
  kind: JourneyKind;
  /** Fecha confirmada (opcional). Solo MAIA tiene fecha confirmada. */
  founded?: boolean;
  role?: Localized;
  body: Localized;
  activities?: Localized<string[]>;
  /** Ámbitos del capítulo, tomados del propio texto (no añadir logros no confirmados). */
  focus?: Localized<string[]>;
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
    focus: {
      es: ['Consultoría', 'Estrategia', 'Desarrollo empresarial', 'Soluciones propias'],
      en: ['Consulting', 'Strategy', 'Business development', 'Own solutions'],
      it: ['Consulenza', 'Strategia', "Sviluppo d'impresa", 'Soluzioni proprie'],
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
    focus: {
      es: ['Administración', 'Gestión operativa', 'Atención a clientes', 'Seguimiento de procesos', 'Presencia digital'],
      en: ['Administration', 'Operations management', 'Customer service', 'Process follow-up', 'Digital presence'],
      it: ['Amministrazione', 'Gestione operativa', 'Assistenza clienti', 'Monitoraggio dei processi', 'Presenza digitale'],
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
    focus: {
      es: ['Gestión organizacional', 'Liderazgo colaborativo', 'Procesos de talento', 'Iniciativas digitales'],
      en: ['Organizational management', 'Collaborative leadership', 'Talent processes', 'Digital initiatives'],
      it: ['Gestione organizzativa', 'Leadership collaborativa', 'Processi di gestione dei talenti', 'Iniziative digitali'],
    },
  },
  {
    id: 'future',
    name: 'Construyendo el futuro',
    nameLocalized: { es: 'Construyendo el futuro', en: 'Building the future', it: 'Costruendo il futuro' },
    kind: 'future',
    project: 'orbit-nexus',
    body: {
      es: 'Hoy construyo productos propios, integro la inteligencia artificial en mi trabajo y desarrollo Orbit Nexus junto con nuevos proyectos empresariales.',
      en: 'Today I build my own products, integrate artificial intelligence into my work and develop Orbit Nexus alongside new business projects.',
      it: "Oggi costruisco prodotti propri, integro l'intelligenza artificiale nel mio lavoro e sviluppo Orbit Nexus insieme a nuovi progetti imprenditoriali.",
    },
    focus: {
      es: ['Productos propios', 'Inteligencia artificial', 'Orbit Nexus', 'Nuevos proyectos empresariales'],
      en: ['Own products', 'Artificial intelligence', 'Orbit Nexus', 'New business projects'],
      it: ['Prodotti propri', 'Intelligenza artificiale', 'Orbit Nexus', 'Nuovi progetti imprenditoriali'],
    },
  },
];

/** Nombre visible del capítulo en el idioma activo. */
export const chapterName = (item: JourneyItem, locale: Locale) => item.nameLocalized?.[locale] ?? item.name;
