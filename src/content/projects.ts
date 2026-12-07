import type { Localized } from '@/i18n/config';

/**
 * Portafolio centralizado.
 *
 * Cómo agregar o editar un proyecto:
 * 1. Añade un objeto al arreglo `projects` con un `slug` único (se usa en la URL /[idioma]/work/[slug]).
 * 2. Completa todos los textos en es / en / it.
 * 3. Para imágenes reales, colócalas en /public/media/projects/<slug>/ y añade las rutas a `media`.
 *    Mientras `media.cover` no exista, se muestra una composición abstracta provisional.
 *
 * Reglas editoriales del brief: no inventar cifras, resultados, fechas ni cargos,
 * y no atribuir de forma individual reconocimientos obtenidos en equipo.
 */

export type ProjectType = 'client' | 'own' | 'professional' | 'academic' | 'institutional';

/** Variante de la composición abstracta provisional. */
export type VisualVariant =
  | 'grid'
  | 'rhythm'
  | 'bars'
  | 'orbit-lines'
  | 'type'
  | 'scan'
  | 'diagonal'
  | 'steps'
  | 'horizon'
  | 'frame'
  | 'monogram';

export interface ProjectMedia {
  /** Ruta de la portada, p. ej. '/media/projects/industrial-dryx/cover.jpg' */
  cover?: string;
  /** Imágenes de proceso, mockups o capturas. */
  gallery?: { src: string; alt: Localized }[];
  /** Video opcional (mp4/webm optimizado). */
  video?: string;
}

export interface Project {
  slug: string;
  name: string;
  type: ProjectType;
  category: Localized;
  summary: Localized;
  context: Localized;
  challenge: Localized;
  contribution: Localized;
  solution: Localized;
  skills: Localized<string[]>;
  recognition?: Localized;
  /** El reconocimiento se obtuvo en equipo. */
  teamRecognition?: boolean;
  inDevelopment?: boolean;
  links?: { url: string; label: string }[];
  /** Tamaño en la cuadrícula Bento del inicio. */
  size: 'xl' | 'lg' | 'wide' | 'md' | 'sm';
  visual: VisualVariant;
  media?: ProjectMedia;
}

const catalog: Project[] = [
  {
    slug: 'industrial-dryx',
    name: 'Industrial Dryx',
    type: 'client',
    size: 'xl',
    visual: 'grid',
    category: {
      es: 'Transformación digital B2B',
      en: 'B2B digital transformation',
      it: 'Trasformazione digitale B2B',
    },
    summary: {
      es: 'Ecosistema digital para el sector industrial: sitio institucional, catálogo, cotización y analítica.',
      en: 'A digital ecosystem for the industrial sector: corporate website, catalog, quoting and analytics.',
      it: 'Un ecosistema digitale per il settore industriale: sito istituzionale, catalogo, preventivi e analisi.',
    },
    context: {
      es: 'Empresa del sector industrial que opera en un mercado B2B.',
      en: 'A company in the industrial sector operating in a B2B market.',
      it: 'Azienda del settore industriale che opera in un mercato B2B.',
    },
    challenge: {
      es: 'Llevar la oferta industrial a un entorno digital ordenado, que comunicara con claridad y facilitara el proceso de cotización.',
      en: 'Bringing an industrial offering into an organized digital environment that communicates clearly and makes quoting easier.',
      it: "Portare l'offerta industriale in un ambiente digitale ordinato, capace di comunicare con chiarezza e di semplificare le richieste di preventivo.",
    },
    contribution: {
      es: 'Arquitectura de información, posicionamiento corporativo, catálogo digital, definición de procesos de cotización e integración de analítica digital.',
      en: 'Information architecture, corporate positioning, digital catalog, quoting process design and digital analytics integration.',
      it: "Architettura dell'informazione, posizionamento aziendale, catalogo digitale, definizione dei processi di preventivo e integrazione dell'analisi digitale.",
    },
    solution: {
      es: 'Un ecosistema digital que integra sitio institucional, catálogo digital, procesos de cotización y medición.',
      en: 'A digital ecosystem that brings together the corporate website, digital catalog, quoting processes and measurement.',
      it: 'Un ecosistema digitale che integra sito istituzionale, catalogo digitale, processi di preventivo e misurazione.',
    },
    skills: {
      es: ['Transformación digital', 'Arquitectura de información', 'Desarrollo web', 'Posicionamiento', 'Analítica digital'],
      en: ['Digital transformation', 'Information architecture', 'Web development', 'Positioning', 'Digital analytics'],
      it: ['Trasformazione digitale', "Architettura dell'informazione", 'Sviluppo web', 'Posizionamento', 'Analisi digitale'],
    },
    links: [{ url: 'https://dryx.com.mx/', label: 'dryx.com.mx' }],
  },
  {
    slug: 'orbit-nexus',
    name: 'Orbit Nexus',
    type: 'own',
    size: 'lg',
    visual: 'orbit-lines',
    inDevelopment: true,
    category: {
      es: 'Producto tecnológico propio',
      en: 'Own technology product',
      it: 'Prodotto tecnologico proprio',
    },
    summary: {
      es: 'Sistema financiero y administrativo en desarrollo, orientado a la eficiencia operativa.',
      en: 'A financial and administrative system in development, focused on operational efficiency.',
      it: "Sistema finanziario e amministrativo in sviluppo, orientato all'efficienza operativa.",
    },
    context: {
      es: 'Producto propio en desarrollo dentro de mi práctica emprendedora.',
      en: 'An own product in development within my entrepreneurial practice.',
      it: 'Prodotto proprio in sviluppo nella mia attività imprenditoriale.',
    },
    challenge: {
      es: 'Reunir en un solo sistema tareas financieras y administrativas que suelen gestionarse de forma dispersa.',
      en: 'Bringing together, in a single system, financial and administrative tasks that are often managed in scattered ways.',
      it: 'Riunire in un unico sistema attività finanziarie e amministrative che spesso vengono gestite in modo frammentato.',
    },
    contribution: {
      es: 'Concepción del producto, definición funcional y desarrollo.',
      en: 'Product conception, functional definition and development.',
      it: 'Ideazione del prodotto, definizione funzionale e sviluppo.',
    },
    solution: {
      es: 'Un sistema que integra gestión documental, automatización, administración de gastos, visualización de información y herramientas orientadas a la eficiencia operativa.',
      en: 'A system that integrates document management, automation, expense management, data visualization and tools for operational efficiency.',
      it: "Un sistema che integra gestione documentale, automazione, gestione delle spese, visualizzazione delle informazioni e strumenti per l'efficienza operativa.",
    },
    skills: {
      es: ['Producto digital', 'SaaS', 'Automatización', 'Visualización de datos', 'Finanzas operativas'],
      en: ['Digital product', 'SaaS', 'Automation', 'Data visualization', 'Operational finance'],
      it: ['Prodotto digitale', 'SaaS', 'Automazione', 'Visualizzazione dei dati', 'Finanza operativa'],
    },
    links: [{ url: 'https://orbitne.com/', label: 'orbitne.com' }],
  },
  {
    slug: 'k-bang',
    name: 'K-BANG',
    type: 'client',
    size: 'lg',
    visual: 'bars',
    category: {
      es: 'Estrategia digital y experiencia de usuario',
      en: 'Digital strategy and user experience',
      it: 'Strategia digitale ed esperienza utente',
    },
    summary: {
      es: 'Ecosistema digital que conecta comunidad, entretenimiento y tecnología, con sistema propio de boletos.',
      en: 'A digital ecosystem connecting community, entertainment and technology, with its own ticketing system.',
      it: 'Un ecosistema digitale che unisce comunità, intrattenimento e tecnologia, con un proprio sistema di biglietteria.',
    },
    context: {
      es: 'Proyecto orientado a una comunidad vinculada al entretenimiento y a la organización de eventos.',
      en: 'A project for a community connected to entertainment and event organization.',
      it: "Progetto rivolto a una comunità legata all'intrattenimento e all'organizzazione di eventi.",
    },
    challenge: {
      es: 'Centralizar la organización de eventos y mejorar la experiencia digital de la comunidad.',
      en: "Centralizing event organization and improving the community's digital experience.",
      it: "Centralizzare l'organizzazione degli eventi e migliorare l'esperienza digitale della comunità.",
    },
    contribution: {
      es: 'Conceptualización y desarrollo del ecosistema digital, de la plataforma institucional y del sistema de gestión de boletos.',
      en: 'Conceptualization and development of the digital ecosystem, the institutional platform and the ticket management system.',
      it: "Ideazione e sviluppo dell'ecosistema digitale, della piattaforma istituzionale e del sistema di gestione dei biglietti.",
    },
    solution: {
      es: 'Una plataforma institucional integrada con un sistema de gestión de boletos.',
      en: 'An institutional platform integrated with a ticket management system.',
      it: 'Una piattaforma istituzionale integrata con un sistema di gestione dei biglietti.',
    },
    skills: {
      es: ['Estrategia digital', 'Experiencia de usuario', 'Desarrollo web', 'Producto digital', 'Comunidad'],
      en: ['Digital strategy', 'User experience', 'Web development', 'Digital product', 'Community'],
      it: ['Strategia digitale', 'Esperienza utente', 'Sviluppo web', 'Prodotto digitale', 'Comunità'],
    },
    links: [
      { url: 'https://k-bang.com.mx/', label: 'k-bang.com.mx' },
      { url: 'https://boletos.k-bang.com.mx/', label: 'boletos.k-bang.com.mx' },
    ],
  },
  {
    slug: 'ntt-data',
    name: 'NTT DATA',
    type: 'academic',
    size: 'md',
    visual: 'scan',
    teamRecognition: true,
    category: {
      es: 'Innovación tecnológica y SaaS',
      en: 'Technology innovation and SaaS',
      it: 'Innovazione tecnologica e SaaS',
    },
    summary: {
      es: 'Propuesta tecnológica para mejorar la comunicación entre consultores, clientes y responsables de proyectos.',
      en: 'A technology proposal to improve communication between consultants, clients and project leads.',
      it: 'Una proposta tecnologica per migliorare la comunicazione tra consulenti, clienti e responsabili di progetto.',
    },
    context: {
      es: 'Reto académico colaborativo con NTT DATA.',
      en: 'A collaborative academic challenge with NTT DATA.',
      it: 'Sfida accademica collaborativa con NTT DATA.',
    },
    challenge: {
      es: 'Mejorar la comunicación, la coordinación y la supervisión entre consultores, clientes y responsables de proyectos.',
      en: 'Improving communication, coordination and oversight between consultants, clients and project leads.',
      it: 'Migliorare la comunicazione, il coordinamento e la supervisione tra consulenti, clienti e responsabili di progetto.',
    },
    contribution: {
      es: 'Participación en el diseño y desarrollo de la propuesta tecnológica dentro de un equipo.',
      en: 'Took part, as a team member, in designing and developing the technology proposal.',
      it: 'Partecipazione, come membro del team, alla progettazione e allo sviluppo della proposta tecnologica.',
    },
    solution: {
      es: 'Una propuesta de plataforma con enfoque SaaS para coordinar a los actores de cada proyecto.',
      en: 'A SaaS-oriented platform proposal to coordinate everyone involved in each project.',
      it: 'Una proposta di piattaforma in ottica SaaS per coordinare tutti gli attori di ogni progetto.',
    },
    skills: {
      es: ['Diseño de SaaS', 'Innovación', 'Gestión de proyectos', 'Trabajo en equipo'],
      en: ['SaaS design', 'Innovation', 'Project management', 'Teamwork'],
      it: ['Progettazione SaaS', 'Innovazione', 'Gestione di progetti', 'Lavoro di squadra'],
    },
    recognition: {
      es: 'Segundo lugar en un reto académico colaborativo.',
      en: 'Second place in a collaborative academic challenge.',
      it: 'Secondo posto in una sfida accademica collaborativa.',
    },
  },
  {
    slug: 'perfect-choice',
    name: 'Perfect Choice',
    type: 'academic',
    size: 'md',
    visual: 'diagonal',
    teamRecognition: true,
    category: {
      es: 'Consultoría estratégica',
      en: 'Strategic consulting',
      it: 'Consulenza strategica',
    },
    summary: {
      es: 'Análisis empresarial sobre cultura organizacional, liderazgo, transformación y diversificación.',
      en: 'Business analysis on organizational culture, leadership, transformation and diversification.',
      it: 'Analisi aziendale su cultura organizzativa, leadership, trasformazione e diversificazione.',
    },
    context: {
      es: 'Proyecto académico colaborativo con Perfect Choice.',
      en: 'A collaborative academic project with Perfect Choice.',
      it: 'Progetto accademico collaborativo con Perfect Choice.',
    },
    challenge: {
      es: 'Analizar la organización desde su cultura, su liderazgo y sus oportunidades de transformación y diversificación.',
      en: 'Analyzing the organization through its culture, leadership and opportunities for transformation and diversification.',
      it: "Analizzare l'organizzazione attraverso la sua cultura, la sua leadership e le opportunità di trasformazione e diversificazione.",
    },
    contribution: {
      es: 'Participación en el análisis empresarial y en la construcción de la propuesta estratégica del equipo.',
      en: "Contributed to the business analysis and to building the team's strategic proposal.",
      it: "Contributo all'analisi aziendale e alla costruzione della proposta strategica del team.",
    },
    solution: {
      es: 'Una propuesta estratégica integral presentada por el equipo.',
      en: 'A comprehensive strategic proposal presented by the team.',
      it: 'Una proposta strategica completa presentata dal team.',
    },
    skills: {
      es: ['Consultoría estratégica', 'Cultura organizacional', 'Liderazgo', 'Transformación'],
      en: ['Strategic consulting', 'Organizational culture', 'Leadership', 'Transformation'],
      it: ['Consulenza strategica', 'Cultura organizzativa', 'Leadership', 'Trasformazione'],
    },
    recognition: {
      es: 'Proyecto ganador.',
      en: 'Winning project.',
      it: 'Progetto vincitore.',
    },
  },
  {
    slug: 'bet',
    name: 'BET',
    type: 'client',
    size: 'md',
    visual: 'rhythm',
    category: {
      es: 'Tecnología y sector médico',
      en: 'Technology and healthcare',
      it: 'Tecnologia e settore medico',
    },
    summary: {
      es: 'Experiencia digital para el sector médico: identidad, comunicación especializada y desarrollo web.',
      en: 'A digital experience for healthcare: identity, specialized communication and web development.',
      it: 'Esperienza digitale per il settore medico: identità, comunicazione specialistica e sviluppo web.',
    },
    context: {
      es: 'Proyecto para el sector médico.',
      en: 'A project for the healthcare sector.',
      it: 'Progetto per il settore medico.',
    },
    challenge: {
      es: 'Comunicar servicios médicos especializados con claridad y una presencia digital profesional.',
      en: 'Communicating specialized medical services with clarity and a professional digital presence.',
      it: 'Comunicare servizi medici specialistici con chiarezza e una presenza digitale professionale.',
    },
    contribution: {
      es: 'Identidad visual, comunicación especializada, desarrollo web y presencia digital.',
      en: 'Visual identity, specialized communication, web development and digital presence.',
      it: 'Identità visiva, comunicazione specialistica, sviluppo web e presenza digitale.',
    },
    solution: {
      es: 'Una experiencia digital orientada al sector médico.',
      en: 'A digital experience designed for the healthcare sector.',
      it: 'Un’esperienza digitale pensata per il settore medico.',
    },
    skills: {
      es: ['Identidad visual', 'Desarrollo web', 'Comunicación especializada', 'Presencia digital'],
      en: ['Visual identity', 'Web development', 'Specialized communication', 'Digital presence'],
      it: ['Identità visiva', 'Sviluppo web', 'Comunicazione specialistica', 'Presenza digitale'],
    },
    links: [{ url: 'https://bodyedge.mx/', label: 'bodyedge.mx' }],
  },
  {
    slug: 'off',
    name: 'OFF',
    type: 'own',
    size: 'md',
    visual: 'type',
    category: {
      es: 'Proyecto editorial independiente',
      en: 'Independent editorial project',
      it: 'Progetto editoriale indipendente',
    },
    summary: {
      es: 'Escritura, narrativa, identidad de marca y una plataforma digital multilingüe.',
      en: 'Writing, narrative, brand identity and a multilingual digital platform.',
      it: 'Scrittura, narrativa, identità di marca e una piattaforma digitale multilingue.',
    },
    context: {
      es: 'Proyecto editorial independiente y propio.',
      en: 'An independent editorial project of my own.',
      it: 'Progetto editoriale indipendente e personale.',
    },
    challenge: {
      es: 'Unir el contenido narrativo con una identidad propia y una plataforma accesible en varios idiomas.',
      en: 'Bringing narrative content together with its own identity and a platform accessible in several languages.',
      it: 'Unire il contenuto narrativo a un’identità propria e a una piattaforma accessibile in più lingue.',
    },
    contribution: {
      es: 'Escritura, narrativa, identidad de marca y desarrollo tecnológico.',
      en: 'Writing, narrative, brand identity and technology development.',
      it: 'Scrittura, narrativa, identità di marca e sviluppo tecnologico.',
    },
    solution: {
      es: 'Una plataforma digital multilingüe para el proyecto editorial.',
      en: 'A multilingual digital platform for the editorial project.',
      it: 'Una piattaforma digitale multilingue per il progetto editoriale.',
    },
    skills: {
      es: ['Narrativa', 'Identidad de marca', 'Desarrollo web', 'Internacionalización'],
      en: ['Storytelling', 'Brand identity', 'Web development', 'Internationalization'],
      it: ['Narrativa', 'Identità di marca', 'Sviluppo web', 'Internazionalizzazione'],
    },
    links: [{ url: 'https://off.maiabusiness.com/', label: 'off.maiabusiness.com' }],
  },
  {
    slug: 'kairos',
    name: 'KAIROS',
    type: 'client',
    size: 'sm',
    visual: 'horizon',
    category: {
      es: 'Estrategia creativa',
      en: 'Creative strategy',
      it: 'Strategia creativa',
    },
    summary: {
      es: 'Comunicación visual y propuestas creativas para servicios de protección financiera y familiar.',
      en: 'Visual communication and creative proposals for financial and family protection services.',
      it: 'Comunicazione visiva e proposte creative per servizi di protezione finanziaria e familiare.',
    },
    context: {
      es: 'Servicios de protección financiera y familiar.',
      en: 'Financial and family protection services.',
      it: 'Servizi di protezione finanziaria e familiare.',
    },
    challenge: {
      es: 'Comunicar servicios de protección de forma cercana, clara y confiable.',
      en: 'Communicating protection services in a way that feels close, clear and trustworthy.',
      it: 'Comunicare servizi di protezione in modo vicino, chiaro e affidabile.',
    },
    contribution: {
      es: 'Desarrollo de comunicación visual y propuestas creativas.',
      en: 'Development of visual communication and creative proposals.',
      it: 'Sviluppo della comunicazione visiva e delle proposte creative.',
    },
    solution: {
      es: 'Un conjunto de piezas y propuestas creativas alineadas con el servicio.',
      en: 'A set of creative pieces and proposals aligned with the service.',
      it: 'Un insieme di materiali e proposte creative coerenti con il servizio.',
    },
    skills: {
      es: ['Estrategia creativa', 'Comunicación visual', 'Dirección creativa'],
      en: ['Creative strategy', 'Visual communication', 'Creative direction'],
      it: ['Strategia creativa', 'Comunicazione visiva', 'Direzione creativa'],
    },
  },
  {
    slug: 'identidad-corporativa',
    name: 'Identidad corporativa',
    type: 'client',
    size: 'sm',
    visual: 'monogram',
    category: {
      es: 'Branding y dirección creativa',
      en: 'Branding and creative direction',
      it: 'Branding e direzione creativa',
    },
    summary: {
      es: 'Conceptualización de marcas, logotipos, sistemas visuales y posicionamiento.',
      en: 'Brand conceptualization, logos, visual systems and positioning.',
      it: 'Ideazione di marchi, loghi, sistemi visivi e posizionamento.',
    },
    context: {
      es: 'Colección de proyectos de identidad corporativa.',
      en: 'A collection of corporate identity projects.',
      it: 'Una raccolta di progetti di identità aziendale.',
    },
    challenge: {
      es: 'Traducir la esencia de cada organización en una identidad visual coherente y diferenciada.',
      en: "Translating each organization's essence into a coherent, distinctive visual identity.",
      it: "Tradurre l'essenza di ogni organizzazione in un'identità visiva coerente e distintiva.",
    },
    contribution: {
      es: 'Conceptualización de marcas, exploración de logotipos, sistemas visuales y posicionamiento.',
      en: 'Brand conceptualization, logo exploration, visual systems and positioning.',
      it: 'Ideazione di marchi, esplorazione di loghi, sistemi visivi e posizionamento.',
    },
    solution: {
      es: 'Sistemas de identidad corporativa listos para aplicarse en distintos puntos de contacto.',
      en: 'Corporate identity systems ready to be applied across different touchpoints.',
      it: 'Sistemi di identità aziendale pronti per essere applicati nei diversi punti di contatto.',
    },
    skills: {
      es: ['Branding', 'Dirección creativa', 'Sistemas visuales', 'Posicionamiento'],
      en: ['Branding', 'Creative direction', 'Visual systems', 'Positioning'],
      it: ['Branding', 'Direzione creativa', 'Sistemi visivi', 'Posizionamento'],
    },
  },
  {
    slug: 'suut',
    name: 'SUUT',
    type: 'professional',
    size: 'wide',
    visual: 'steps',
    category: {
      es: 'Administración y transformación digital',
      en: 'Administration and digital transformation',
      it: 'Amministrazione e trasformazione digitale',
    },
    summary: {
      es: 'Gestión administrativa, operaciones, procesos, atención a clientes y presencia digital.',
      en: 'Administrative management, operations, processes, customer service and digital presence.',
      it: 'Gestione amministrativa, operazioni, processi, assistenza clienti e presenza digitale.',
    },
    context: {
      es: 'Experiencia profesional en SUUT.',
      en: 'Professional experience at SUUT.',
      it: 'Esperienza professionale presso SUUT.',
    },
    challenge: {
      es: 'Acompañar la operación diaria del negocio mientras se fortalecía su presencia digital.',
      en: "Supporting the business's day-to-day operations while strengthening its digital presence.",
      it: "Supportare l'operatività quotidiana dell'azienda rafforzandone al contempo la presenza digitale.",
    },
    contribution: {
      es: 'Gestión administrativa, operaciones, seguimiento de procesos empresariales, atención a clientes y desarrollo de presencia digital.',
      en: 'Administrative management, operations, business process follow-up, customer service and digital presence development.',
      it: 'Gestione amministrativa, operazioni, monitoraggio dei processi aziendali, assistenza clienti e sviluppo della presenza digitale.',
    },
    solution: {
      es: 'Procesos con seguimiento y una presencia digital en desarrollo para el negocio.',
      en: 'Tracked processes and a developing digital presence for the business.',
      it: "Processi monitorati e una presenza digitale in crescita per l'azienda.",
    },
    skills: {
      es: ['Administración', 'Operaciones', 'Atención a clientes', 'Presencia digital'],
      en: ['Administration', 'Operations', 'Customer service', 'Digital presence'],
      it: ['Amministrazione', 'Operazioni', 'Assistenza clienti', 'Presenza digitale'],
    },
    links: [{ url: 'https://plantassuut.com/', label: 'plantassuut.com' }],
  },
  {
    slug: 'coparmex',
    name: 'COPARMEX',
    type: 'institutional',
    size: 'wide',
    visual: 'frame',
    category: {
      es: 'Liderazgo y gestión organizacional',
      en: 'Leadership and organizational management',
      it: 'Leadership e gestione organizzativa',
    },
    summary: {
      es: 'Vicepresidencia de un capítulo universitario: organización, talento e iniciativas digitales.',
      en: 'Vice presidency of a university chapter: organization, talent and digital initiatives.',
      it: 'Vicepresidenza di un capitolo universitario: organizzazione, talenti e iniziative digitali.',
    },
    context: {
      es: 'Participación institucional como vicepresidenta de un capítulo universitario de COPARMEX.',
      en: 'Institutional involvement as Vice President of a COPARMEX university chapter.',
      it: 'Partecipazione istituzionale come vicepresidente di un capitolo universitario di COPARMEX.',
    },
    challenge: {
      es: 'Coordinar procesos organizacionales y de talento en un entorno colaborativo e institucional.',
      en: 'Coordinating organizational and talent processes in a collaborative, institutional setting.',
      it: 'Coordinare processi organizzativi e di gestione dei talenti in un contesto collaborativo e istituzionale.',
    },
    contribution: {
      es: 'Participación en procesos organizacionales, desarrollo de iniciativas digitales, gestión de talento y colaboración institucional.',
      en: 'Involvement in organizational processes, digital initiatives, talent management and institutional collaboration.',
      it: 'Partecipazione ai processi organizzativi, allo sviluppo di iniziative digitali, alla gestione dei talenti e alla collaborazione istituzionale.',
    },
    solution: {
      es: 'Liderazgo colaborativo al servicio de los objetivos del capítulo.',
      en: "Collaborative leadership in service of the chapter's goals.",
      it: 'Leadership collaborativa al servizio degli obiettivi del capitolo.',
    },
    skills: {
      es: ['Liderazgo colaborativo', 'Gestión organizacional', 'Gestión de talento', 'Iniciativas digitales'],
      en: ['Collaborative leadership', 'Organizational management', 'Talent management', 'Digital initiatives'],
      it: ['Leadership collaborativa', 'Gestione organizzativa', 'Gestione dei talenti', 'Iniziative digitali'],
    },
  },
];

/** Orden de presentación (pensado para la cuadrícula Bento de 12 columnas). */
const order = [
  'industrial-dryx',
  'orbit-nexus',
  'k-bang',
  'ntt-data',
  'perfect-choice',
  'bet',
  'off',
  'suut',
  'kairos',
  'coparmex',
  'identidad-corporativa',
];

export const projects: Project[] = [...catalog].sort(
  (a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99),
);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Nombre visible del proyecto (las marcas no se traducen; "Identidad corporativa" sí). */
export const projectName = (project: Project, locale: keyof Localized): string => {
  if (project.slug === 'identidad-corporativa') {
    return { es: 'Identidad corporativa', en: 'Corporate identity', it: 'Identità aziendale' }[locale];
  }
  return project.name;
};
