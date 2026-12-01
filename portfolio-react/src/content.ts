import type { SiteContent } from './types'

/**
 * CONTEÚDO EDITÁVEL
 * Tudo que aparece no site vem deste arquivo. Texto entre [colchetes] é placeholder
 * e aparece destacado até você substituí-lo. Links vazios ("") aparecem como
 * "link não definido", nunca como link falso. Imagens reais ficam em public/img.
 */
export const content: SiteContent = {
  name: '[SEU NOME]',
  timezone: 'America/Sao_Paulo',
  available: true,
  availableText: 'Disponível para novos projetos',
  busyText: 'Agenda fechada no momento',
  tagline: 'Código que alguém consegue ler às 3 da manhã.',
  lead:
    '[Desenvolvedor de software] em [cidade ou remoto]. Construo [tipo de produto] com [stack principal]. Prefiro [um princípio seu sobre como trabalhar].',
  ficha: [
    ['base', '[Cidade, UF]'],
    ['foco', '[o que você está construindo agora]'],
    ['idiomas', '[Português, Inglês]'],
  ],
  email: 'voce@exemplo.com',
  about: {
    statement: '[Uma frase sua sobre como você pensa software.]',
    items: [
      ['Quem sou', '[Em duas ou três frases: quem você é, de onde vem e o que faz hoje.]'],
      ['Como penso', '[O que você prioriza ao escrever código: clareza, testes, simplicidade, performance.]'],
      ['Problemas que gosto de resolver', '[Tipos de problema que te prendem a atenção, com um exemplo concreto.]'],
      ['Minha abordagem', '[Como você leva uma ideia até produção: etapas, ferramentas, comunicação.]'],
      ['Objetivos', '[O que você busca: tipo de time, produto ou desafio nos próximos anos.]'],
    ],
  },
  projects: [
    {
      id: 'p1', layout: 'feature', mock: 'dashboard',
      name: '[Nome do projeto 1]', kind: '[Aplicação web]', year: '[Ano]',
      summary: '[Descrição curta e objetiva do que o projeto faz.]',
      problem: '[Qual problema real este projeto resolve e para quem.]',
      features: ['[Funcionalidade principal 1]', '[Funcionalidade principal 2]', '[Funcionalidade principal 3]'],
      stack: ['[Tecnologia 1]', '[Tecnologia 2]', '[Tecnologia 3]'],
      demo: '', repo: '', images: [],
    },
    {
      id: 'p2', layout: 'split', mock: 'mobile',
      name: '[Nome do projeto 2]', kind: '[Aplicativo mobile ou PWA]', year: '[Ano]',
      summary: '[Descrição curta e objetiva do que o projeto faz.]',
      problem: '[Escreva o problema em uma frase forte. Ele ganha destaque neste layout.]',
      features: ['[Funcionalidade principal 1]', '[Funcionalidade principal 2]', '[Funcionalidade principal 3]'],
      stack: ['[Tecnologia 1]', '[Tecnologia 2]'],
      demo: '', repo: '', images: [],
    },
    {
      id: 'p3', layout: 'row', mock: 'terminal',
      name: '[Nome do projeto 3]', kind: '[Ferramenta de linha de comando ou API]', year: '[Ano]',
      summary: '[Descrição curta e objetiva do que o projeto faz.]',
      problem: '[Qual problema real este projeto resolve e para quem.]',
      features: ['[Funcionalidade principal 1]', '[Funcionalidade principal 2]'],
      stack: ['[Tecnologia 1]', '[Tecnologia 2]'],
      demo: '', repo: '', images: [],
    },
  ],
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
  contact: {
    headline: 'Tem um problema interessante? Me conta.',
    links: [
      { label: 'GitHub', icon: 'github', url: '' },
      { label: 'LinkedIn', icon: 'linkedin', url: '' },
      // { label: 'Site', icon: 'link', url: 'https://...' },
    ],
  },
  sections: [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'stack', label: 'Stack' },
    { id: 'notas', label: 'Notas' },
    { id: 'contato', label: 'Contato' },
  ],
}
