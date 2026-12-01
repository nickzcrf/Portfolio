import type { Lang, Project, SiteContent } from './types'

/**
 * CONTEÚDO EDITÁVEL, nos três idiomas (pt, en, es).
 * - Dados que não mudam de idioma ficam em `shared` (nome, e-mail, links).
 * - Textos ficam em `pt`, `en` e `es`. Edite os três ao mudar algo.
 * - Texto entre [colchetes] é placeholder e aparece destacado até você trocá-lo.
 * - Links vazios ("") aparecem como "link não definido", nunca como link falso.
 * - Capturas de tela reais: coloque em public/img e preencha `images` (ver `projects`).
 */
const shared = {
  name: 'Nicolas',
  timezone: 'America/Sao_Paulo',
  available: true,
  email: 'nicolasrobertoalmeidasilva@gmail.com',
  github: 'https://github.com/nickzcrf',
  linkedin: 'https://www.linkedin.com/in/nicolassilvabeto/',
  instagram: 'https://www.instagram.com/nicolas.bit/',
}

const contactLinks = [
  { label: 'GitHub', icon: 'github' as const, url: shared.github },
  { label: 'LinkedIn', icon: 'linkedin' as const, url: shared.linkedin },
  { label: 'Instagram', icon: 'instagram' as const, url: shared.instagram },
  // { label: 'Site', icon: 'link' as const, url: 'https://...' },
]

export const sectionIds = ['inicio', 'sobre', 'projetos', 'stack', 'notas', 'contato']
const sections = (labels: string[]) => sectionIds.map((id, i) => ({ id, label: labels[i] }))

interface ProjectTexts {
  name: (n: number) => string; year: string; kinds: [string, string, string]
  summary: string; problem: string; problemSplit: string
  feature: (n: number) => string; tech: (n: number) => string
}
/** Estrutura dos 3 projetos (layouts, ilustrações, links). Só os textos mudam por idioma. */
const projects = (x: ProjectTexts): Project[] => [
  {
    id: 'p1', layout: 'feature', mock: 'dashboard', name: x.name(1), kind: x.kinds[0], year: x.year,
    summary: x.summary, problem: x.problem,
    features: [x.feature(1), x.feature(2), x.feature(3)], stack: [x.tech(1), x.tech(2), x.tech(3)],
    demo: '', repo: '', images: [],
  },
  {
    id: 'p2', layout: 'split', mock: 'mobile', name: x.name(2), kind: x.kinds[1], year: x.year,
    summary: x.summary, problem: x.problemSplit,
    features: [x.feature(1), x.feature(2), x.feature(3)], stack: [x.tech(1), x.tech(2)],
    demo: '', repo: '', images: [],
  },
  {
    id: 'p3', layout: 'row', mock: 'terminal', name: x.name(3), kind: x.kinds[2], year: x.year,
    summary: x.summary, problem: x.problem,
    features: [x.feature(1), x.feature(2)], stack: [x.tech(1), x.tech(2)],
    demo: '', repo: '', images: [],
  },
]

const pt: SiteContent = {
  ...shared,
  availableText: 'Disponível para novos projetos',
  busyText: 'Agenda fechada no momento',
  tagline: 'Código que alguém consegue ler às 3 da manhã.',
  lead: 'Estudo Engenharia de Software na UnB, em Brasília. Construo [tipo de produto] com [stack principal]. Prefiro [um princípio seu sobre como trabalhar].',
  ficha: [
    ['base', 'Brasília, DF'],
    ['curso', 'Engenharia de Software, UnB'],
    ['idiomas', 'Português e inglês fluentes'],
    ['foco', '[o que você está construindo agora]'],
  ],
  about: {
    statement: '[Uma frase sua sobre como você pensa software.]',
    items: [
      ['Quem sou', 'Tenho 19 anos, estudo Engenharia de Software na Universidade de Brasília (UnB) e moro em Brasília, DF. [Acrescente o que te levou à programação.]'],
      ['Como penso', '[O que você prioriza ao escrever código: clareza, testes, simplicidade, performance.]'],
      ['Problemas que gosto de resolver', '[Tipos de problema que te prendem a atenção, com um exemplo concreto.]'],
      ['Minha abordagem', '[Como você leva uma ideia até produção: etapas, ferramentas, comunicação.]'],
      ['Objetivos', '[O que você busca: tipo de time, produto ou desafio nos próximos anos.]'],
    ],
  },
  projects: projects({
    name: (n) => `[Nome do projeto ${n}]`, year: '[Ano]',
    kinds: ['[Aplicação web]', '[Aplicativo mobile ou PWA]', '[Ferramenta de linha de comando ou API]'],
    summary: '[Descrição curta e objetiva do que o projeto faz.]',
    problem: '[Qual problema real este projeto resolve e para quem.]',
    problemSplit: '[Escreva o problema em uma frase forte. Ele ganha destaque neste layout.]',
    feature: (n) => `[Funcionalidade principal ${n}]`, tech: (n) => `[Tecnologia ${n}]`,
  }),
  stack: [
    { label: 'Linguagens', icon: 'code', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
    { label: 'Front-end', icon: 'layout', items: ['React', 'Tailwind CSS', 'HTML e CSS', 'Vite'] },
    { label: 'Back-end', icon: 'server', items: ['Node.js', 'Express', 'APIs REST'] },
    { label: 'Banco de dados', icon: 'database', items: ['PostgreSQL', 'SQLite', 'Redis'] },
    { label: 'Ferramentas', icon: 'wrench', items: ['Git', 'Docker', 'Linux', 'VS Code'] },
    { label: 'Outros conhecimentos', icon: 'compass', items: ['Acessibilidade', 'Testes automatizados', 'Revisão de código'] },
  ],
  stackNote: 'Lista de exemplo. Edite em src/content.ts com o que você realmente usa.',
  notes: [
    { date: '[AAAA-MM-DD]', title: '[Título de uma nota sobre tecnologia ou processo]', text: '[Duas linhas sobre o que você aprendeu ou decidiu.]', url: '' },
    { date: '[AAAA-MM-DD]', title: '[Outra nota: uma decisão técnica, um erro, uma ferramenta]', text: '[Duas linhas sobre o que você aprendeu ou decidiu.]', url: '' },
  ],
  contact: { headline: 'Tem um problema interessante? Me conta.', links: contactLinks },
  sections: sections(['Início', 'Sobre', 'Projetos', 'Stack', 'Notas', 'Contato']),
}

const en: SiteContent = {
  ...shared,
  availableText: 'Available for new projects',
  busyText: 'Not taking new work right now',
  tagline: 'Code someone can read at 3 a.m.',
  lead: "I study Software Engineering at UnB, in Brasília. I build [type of product] with [main stack]. I prefer [a principle of yours about how to work].",
  ficha: [
    ['base', 'Brasília, Brazil'],
    ['degree', 'Software Engineering, UnB'],
    ['languages', 'Fluent Portuguese and English'],
    ['focus', "[what you're building right now]"],
  ],
  about: {
    statement: '[One sentence of yours about how you think about software.]',
    items: [
      ['Who I am', "I'm 19, I study Software Engineering at the University of Brasília (UnB) and I live in Brasília, Brazil. [Add what led you to programming.]"],
      ['How I think', '[What you prioritize when writing code: clarity, tests, simplicity, performance.]'],
      ['Problems I like to solve', '[The kinds of problems that hold your attention, with a concrete example.]'],
      ['My approach', '[How you take an idea to production: steps, tools, communication.]'],
      ['Goals', '[What you are looking for: type of team, product or challenge in the next few years.]'],
    ],
  },
  projects: projects({
    name: (n) => `[Project ${n} name]`, year: '[Year]',
    kinds: ['[Web application]', '[Mobile app or PWA]', '[Command-line tool or API]'],
    summary: '[Short, objective description of what the project does.]',
    problem: '[What real problem this project solves, and for whom.]',
    problemSplit: '[Write the problem as one strong sentence. It gets the spotlight in this layout.]',
    feature: (n) => `[Main feature ${n}]`, tech: (n) => `[Technology ${n}]`,
  }),
  stack: [
    { label: 'Languages', icon: 'code', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
    { label: 'Front-end', icon: 'layout', items: ['React', 'Tailwind CSS', 'HTML and CSS', 'Vite'] },
    { label: 'Back-end', icon: 'server', items: ['Node.js', 'Express', 'REST APIs'] },
    { label: 'Databases', icon: 'database', items: ['PostgreSQL', 'SQLite', 'Redis'] },
    { label: 'Tools', icon: 'wrench', items: ['Git', 'Docker', 'Linux', 'VS Code'] },
    { label: 'Other knowledge', icon: 'compass', items: ['Accessibility', 'Automated testing', 'Code review'] },
  ],
  stackNote: 'Example list. Edit it in src/content.ts with what you actually use.',
  notes: [
    { date: '[YYYY-MM-DD]', title: '[Title of a note about technology or process]', text: '[Two lines about what you learned or decided.]', url: '' },
    { date: '[YYYY-MM-DD]', title: '[Another note: a technical decision, a mistake, a tool]', text: '[Two lines about what you learned or decided.]', url: '' },
  ],
  contact: { headline: 'Got an interesting problem? Tell me.', links: contactLinks },
  sections: sections(['Home', 'About', 'Projects', 'Stack', 'Notes', 'Contact']),
}

const es: SiteContent = {
  ...shared,
  availableText: 'Disponible para nuevos proyectos',
  busyText: 'Agenda cerrada por ahora',
  tagline: 'Código que alguien puede leer a las 3 de la mañana.',
  lead: 'Estudio Ingeniería de Software en la UnB, en Brasilia. Construyo [tipo de producto] con [stack principal]. Prefiero [un principio tuyo sobre cómo trabajar].',
  ficha: [
    ['base', 'Brasilia, Brasil'],
    ['carrera', 'Ingeniería de Software, UnB'],
    ['idiomas', 'Portugués e inglés fluidos'],
    ['enfoque', '[lo que estás construyendo ahora]'],
  ],
  about: {
    statement: '[Una frase tuya sobre cómo piensas el software.]',
    items: [
      ['Quién soy', 'Tengo 19 años, estudio Ingeniería de Software en la Universidad de Brasilia (UnB) y vivo en Brasilia, Brasil. [Agrega lo que te llevó a la programación.]'],
      ['Cómo pienso', '[Lo que priorizas al escribir código: claridad, pruebas, simplicidad, rendimiento.]'],
      ['Problemas que me gusta resolver', '[Tipos de problema que te atrapan, con un ejemplo concreto.]'],
      ['Mi enfoque', '[Cómo llevas una idea a producción: etapas, herramientas, comunicación.]'],
      ['Objetivos', '[Lo que buscas: tipo de equipo, producto o desafío en los próximos años.]'],
    ],
  },
  projects: projects({
    name: (n) => `[Nombre del proyecto ${n}]`, year: '[Año]',
    kinds: ['[Aplicación web]', '[App móvil o PWA]', '[Herramienta de línea de comandos o API]'],
    summary: '[Descripción corta y objetiva de lo que hace el proyecto.]',
    problem: '[Qué problema real resuelve este proyecto y para quién.]',
    problemSplit: '[Escribe el problema en una frase fuerte. Aquí se destaca en este diseño.]',
    feature: (n) => `[Funcionalidad principal ${n}]`, tech: (n) => `[Tecnología ${n}]`,
  }),
  stack: [
    { label: 'Lenguajes', icon: 'code', items: ['TypeScript', 'JavaScript', 'Python', 'SQL'] },
    { label: 'Front-end', icon: 'layout', items: ['React', 'Tailwind CSS', 'HTML y CSS', 'Vite'] },
    { label: 'Back-end', icon: 'server', items: ['Node.js', 'Express', 'APIs REST'] },
    { label: 'Bases de datos', icon: 'database', items: ['PostgreSQL', 'SQLite', 'Redis'] },
    { label: 'Herramientas', icon: 'wrench', items: ['Git', 'Docker', 'Linux', 'VS Code'] },
    { label: 'Otros conocimientos', icon: 'compass', items: ['Accesibilidad', 'Pruebas automatizadas', 'Revisión de código'] },
  ],
  stackNote: 'Lista de ejemplo. Edítala en src/content.ts con lo que realmente usas.',
  notes: [
    { date: '[AAAA-MM-DD]', title: '[Título de una nota sobre tecnología o proceso]', text: '[Dos líneas sobre lo que aprendiste o decidiste.]', url: '' },
    { date: '[AAAA-MM-DD]', title: '[Otra nota: una decisión técnica, un error, una herramienta]', text: '[Dos líneas sobre lo que aprendiste o decidiste.]', url: '' },
  ],
  contact: { headline: '¿Tienes un problema interesante? Cuéntame.', links: contactLinks },
  sections: sections(['Inicio', 'Acerca de', 'Proyectos', 'Stack', 'Notas', 'Contacto']),
}

export const contents: Record<Lang, SiteContent> = { pt, en, es }
