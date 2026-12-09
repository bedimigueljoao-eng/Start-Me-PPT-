export interface SlideMeta {
  id: number;
  code: string;
  section: string;
  sectionIndex: number;
  title: string;
  shortTitle: string;
  theme: 'navy' | 'light';
}

export const SLIDES_META: SlideMeta[] = [
  { id: 1, code: '01', section: 'Abertura & Plano Inicial', sectionIndex: 1, title: 'START@ME · Edição 2026/2027', shortTitle: 'Capa Executiva', theme: 'navy' },
  { id: 2, code: '02', section: 'Abertura & Plano Inicial', sectionIndex: 1, title: 'Mês 3 de 12: Ponto Atual e O Que Muda', shortTitle: 'Ponto Atual (M3/12)', theme: 'light' },
  { id: 3, code: '03', section: 'Abertura & Plano Inicial', sectionIndex: 1, title: 'Plano de Atividades e Decisões para Fevereiro', shortTitle: 'Plano & 5 Decisões', theme: 'light' },
  { id: 4, code: '04', section: 'Diagnóstico', sectionIndex: 2, title: 'Diagnóstico Anterior (6 vs. 11 Meses) e Evolução', shortTitle: 'Diagnóstico Anterior', theme: 'light' },
  { id: 5, code: '05', section: 'Diagnóstico', sectionIndex: 2, title: 'População Atual: 27 Trainees em 15 Áreas', shortTitle: '27 Trainees · 15 Áreas', theme: 'light' },
  { id: 6, code: '06', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Arquitetura em 4 Camadas Sem Burocracia', shortTitle: '4 Camadas do Programa', theme: 'light' },
  { id: 7, code: '07', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Cadência Realista de Reuniões e 3 Avaliações', shortTitle: 'Cadência & Avaliações', theme: 'light' },
  { id: 8, code: '08', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Buddy, Supervisor de Rotação e Job Shadowing', shortTitle: 'Buddy & 5 Papéis', theme: 'light' },
  { id: 9, code: '09', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Rotações, 5 Clusters e Modelo Excel para Chefias', shortTitle: 'Clusters & Modelo Excel', theme: 'light' },
  { id: 10, code: '10', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Comités de Talento, Critérios e Taxas de Continuidade', shortTitle: 'Comités & Critérios', theme: 'light' },
  { id: 11, code: '11', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Grelha de 100 Pontos e Simulação Prática', shortTitle: 'Simulador 100 Pontos', theme: 'light' },
  { id: 12, code: '12', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Team Building de Abril, Tutores e Confidencialidade', shortTitle: 'Team Building & Dados', theme: 'light' },
  { id: 13, code: '13', section: 'Arquitetura & Implementações', sectionIndex: 3, title: 'Indicadores Controláveis e Matriz de Riscos', shortTitle: 'Indicadores & Riscos', theme: 'light' },
  { id: 14, code: '14', section: 'Próxima Edição & Pilotos', sectionIndex: 4, title: 'Plano Técnico por Família: Interna vs. Externa', shortTitle: 'Plano Técnico & ROI', theme: 'light' },
  { id: 15, code: '15', section: 'Próxima Edição & Pilotos', sectionIndex: 4, title: 'Projeto Final, Avaliação 360º e Peer Network', shortTitle: 'Projeto Final & 360º', theme: 'light' },
  { id: 16, code: '16', section: 'Plano Consolidado & Decisão', sectionIndex: 5, title: 'Plano de Atividades Consolidado (Dez 2026 – Out 2027)', shortTitle: 'Cronograma Consolidado', theme: 'light' },
  { id: 17, code: '17', section: 'Plano Consolidado & Decisão', sectionIndex: 5, title: 'Próximos 90 Dias, Decisões do CEO e Pendências', shortTitle: '90 Dias & Decisão CEO', theme: 'navy' },
];

export const INITIAL_PLAN_ROWS = [
  {
    fase: 'Integração & Origem',
    periodo: 'Out – Nov 2026',
    meses: 'M1 – M2',
    acontece: '3 semanas de integração geral e visitas a obras; entrada nas áreas na 4.ª semana; atribuição inicial de tutores.',
    marco: 'Base instalada',
    responsavel: 'RHD & Chefias',
  },
  {
    fase: 'Ajuste & Arranque',
    periodo: 'Dez 2026 – Jan 2027',
    meses: 'M3 – M4',
    acontece: 'Férias coletivas no fim de Dez; 1.º Form. Satisfação (5 Jan); validação de clusters (15 Jan), buddies/supervisores (22 Jan) e critérios (31 Jan).',
    marco: '1.ª Avaliação pós-férias (Jan/Fev)',
    responsavel: 'Direção, RHD & Chefias',
  },
  {
    fase: 'Rotação 1 & Alinhamento',
    periodo: 'Fev – Abr 2027',
    meses: 'M5 – M7',
    acontece: 'Rotação 1 (3 meses, SHEQ em onda 1); 1.º Comité (Fev); Formação 1 (Fev); 2.º Form. Satisfação (5 Abr); Encontro Tutores + Team Building (Abr).',
    marco: '2.ª Avaliação de Desempenho (Abr)',
    responsavel: 'Supervisores, Tutores & RHD',
  },
  {
    fase: 'Rotação 2 & Prontidão',
    periodo: 'Mai – Jul 2027',
    meses: 'M8 – M10',
    acontece: 'Rotação 2 (3 meses, SHEQ em onda 2); Formação 2 (Mai); Peer Network 6m (Mai); 2.º Comité (Jun/Jul); 3.º Form. Satisfação (5 Jul).',
    marco: '3.ª Avaliação final antes de Set (Jul)',
    responsavel: 'Supervisores, Tutores & RHD',
  },
  {
    fase: 'Decisão & Contratação',
    periodo: 'Ago – Out 2027',
    meses: 'M11 – M12',
    acontece: 'Consolidação na origem e levantamento de vagas (Ago); Formação 3 (Ago); 3.º Comité Final (Set); Comunicação até 30 Set; Contratos (Out).',
    marco: 'Decisão 30 Set · Contratos Out',
    responsavel: 'CEO, Direção & RHD',
  },
];

export const IMMEDIATE_DECISIONS = [
  { num: 1, title: 'Aprovar arquitetura do programa', detail: 'Rotações, modelo de buddy, supervisor de rotação e comités.', owner: 'Direção / CEO', deadline: 'Hoje' },
  { num: 2, title: 'Validar grelha de 100 pontos e notas mínimas', detail: 'Ligação direta ao Microsoft Forms (3 avaliações) e faixas de continuidade.', owner: 'Direção / CEO', deadline: 'Hoje' },
  { num: 3, title: 'Validar clusters e rotações no modelo Excel', detail: 'Compatibilidade técnica, capacidade recetora e ondas de SHEQ.', owner: 'Chefias & Tutores', deadline: 'Até 15 Jan 2027' },
  { num: 4, title: 'Confirmar lista de tutores e nomear buddies/supervisores', detail: 'Tutores desde o início; nomeação de 14–20 buddies e supervisores recetores.', owner: 'Chefias & RHD', deadline: 'Até 22 Jan 2027' },
  { num: 5, title: 'Autorizar calendário de decisão até 30 de Setembro', detail: 'Comunicação transparente dos critérios em Janeiro e decisão em Setembro.', owner: 'Direção / CEO', deadline: 'Até 31 Jan 2027' },
];

export const DIAGNOSTIC_DATA = [
  { label: 'Satisfação positiva', m6: '72,0%', m11: '88,5%', delta: '+16,5 p.p.', status: 'good' as const },
  { label: 'Critérios pouco claros', m6: '21,0%', m11: '42,3%', delta: '+21,3 p.p.', status: 'bad' as const },
  { label: 'Feedback formal não regular', m6: '76,0%', m11: '69,2%', delta: '−6,8 p.p.', status: 'warn' as const },
  { label: 'Baixa aplicação da formação', m6: '48,0%', m11: '38,5%', delta: '−9,5 p.p.', status: 'good' as const },
  { label: 'Reuniões raras ou inexistentes', m6: '31,0%', m11: '26,9%', delta: '−4,1 p.p.', status: 'good' as const },
  { label: 'Risco estável', m6: '65,5%', m11: '73,1%', delta: '+7,6 p.p.', status: 'good' as const },
  { label: 'Risco crítico', m6: '10,3%', m11: '15,4%', delta: '+5,1 p.p.', status: 'bad' as const },
  { label: 'Risco muito crítico', m6: '6,9%', m11: '0,0%', delta: '−6,9 p.p.', status: 'good' as const },
];

export const POPULATION_AREAS = [
  { area: 'SHEQ', count: 6, note: '22% do programa · rotação em 2 ondas (3+3)' },
  { area: 'SINF', count: 3, note: 'Grupo de 3 · partilha de tutor e par' },
  { area: 'Metalomecânica', count: 3, note: 'Grupo de 3 · unidade industrial' },
  { area: 'Laboratório', count: 2, note: 'Par natural · rotação alternada' },
  { area: 'Novicer', count: 2, note: 'Par natural · unidade especializada' },
  { area: 'Comercial – Orçamentação', count: 2, note: 'Par natural · engenharia de propostas' },
  { area: 'Gestão de Equipamentos', count: 1, note: 'Área única' },
  { area: 'Aprovisionamentos – Materiais', count: 1, note: 'Área única' },
  { area: 'Prefal', count: 1, note: 'Área única' },
  { area: 'Manutenção', count: 1, note: 'Área única' },
  { area: 'Aprovisionamentos – Peças', count: 1, note: 'Área única' },
  { area: 'Produção', count: 1, note: 'Área única' },
  { area: 'Planeamento', count: 1, note: 'Área única' },
  { area: 'Topografia', count: 1, note: 'Área única' },
  { area: 'Mineração e Agregados', count: 1, note: 'Área única' },
];

export const CLUSTERS = [
  {
    id: 'C1',
    name: 'Cluster 1 · Segurança, Qualidade e Operação',
    areas: ['SHEQ', 'Laboratório', 'Produção', 'Mineração e Agregados', 'Topografia'],
    rationale: 'O risco e a qualidade explicam-se na operação em campo.',
    rule: 'SHEQ (6 trainees) roda obrigatoriamente em 2 ondas de 3 trainees.',
  },
  {
    id: 'C2',
    name: 'Cluster 2 · Engenharia e Planeamento',
    areas: ['Planeamento', 'Produção', 'Gestão de Equipamentos', 'Topografia', 'Comercial – Orçamentação'],
    rationale: 'Prazo, custo, medição e método construtivo andam juntos.',
    rule: 'Rotação cruzada valida cronograma vs. execução real em obra.',
  },
  {
    id: 'C3',
    name: 'Cluster 3 · Equipamentos e Manutenção',
    areas: ['Gestão de Equipamentos', 'Manutenção', 'Metalomecânica', 'Aprovisionamentos – Peças'],
    rationale: 'Disponibilidade mecânica e fiabilidade de frota são a competência comum.',
    rule: 'Requer verificação prévia de EPI e segurança em oficina.',
  },
  {
    id: 'C4',
    name: 'Cluster 4 · Aprovisionamento e Suporte',
    areas: ['Aprovisionamentos – Materiais', 'Aprovisionamentos – Peças', 'SINF'],
    rationale: 'Fluxos de compra, ERP, sistemas e controlo de stock.',
    rule: 'Aprovisionamentos roda internamente entre Materiais, Peças e SINF.',
  },
  {
    id: 'C5',
    name: 'Cluster 5 · Unidades e Produção Especializada',
    areas: ['Prefal', 'Novicer', 'Metalomecânica', 'Laboratório', 'Comercial – Orçamentação'],
    rationale: 'Fabrico industrial, controlo dimensional e resposta ao cliente.',
    rule: 'Validação conjunta entre diretor da unidade e tutor de origem.',
  },
];

export const ROTATION_MATRIX = [
  { origem: 'SHEQ', destino: 'Produção', objetivo: 'Ver o risco na operação', competencia: 'Leitura de risco em campo', dur: '3m (Onda 1/2)', validacao: 'Capacidade e segurança' },
  { origem: 'SHEQ', destino: 'Laboratório', objetivo: 'Ligar risco à qualidade do produto', competencia: 'Amostragem e ensaios', dur: '3m (Onda 1/2)', validacao: 'Vaga no laboratório' },
  { origem: 'SINF', destino: 'Aprovisionamentos', objetivo: 'Compreender o processo de compra', competencia: 'Dados e processos ERP', dur: '3m', validacao: 'Acesso a ERP' },
  { origem: 'Metalomecânica', destino: 'Manutenção', objetivo: 'Fiabilidade e diagnóstico', competencia: 'Diagnóstico de avaria', dur: '3m', validacao: 'Oficina e equipamento' },
  { origem: 'Laboratório', destino: 'SHEQ', objetivo: 'Sistema de gestão e auditoria', competencia: 'Auditoria interna', dur: '3m', validacao: 'Chefia SHEQ' },
  { origem: 'Novicer', destino: 'Metalomecânica', objetivo: 'Processo de fabrico', competencia: 'Controlo dimensional', dur: '3m', validacao: 'Capacidade da unidade' },
  { origem: 'Comercial – Orç.', destino: 'Planeamento', objetivo: 'Custo, prazo e produtividade', competencia: 'Medições e cronograma', dur: '3m', validacao: 'Chefia de planeamento' },
  { origem: 'Gestão Equip.', destino: 'Manutenção', objetivo: 'Disponibilidade de frota', competencia: 'Manutenção preventiva', dur: '3m', validacao: 'Oficina central' },
  { origem: 'Prefal', destino: 'Produção', objetivo: 'Pré-fabricação em obra', competencia: 'Coordenação de produção', dur: '3m', validacao: 'Estaleiro disponível' },
  { origem: 'Manutenção', destino: 'Gestão Equip.', objetivo: 'Gestão de ativos', competencia: 'Indicadores de frota', dur: '3m', validacao: 'Sistema de gestão' },
  { origem: 'Planeamento', destino: 'Comercial – Orç.', objetivo: 'Proposta técnica e económica', competencia: 'Orçamentação', dur: '3m', validacao: 'Chefia comercial' },
  { origem: 'Topografia', destino: 'Mineração e Agreg.', objetivo: 'Levantamento em lavra', competencia: 'Medição e controlo', dur: '3m', validacao: 'Acesso à frente de lavra' },
  { origem: 'Mineração e Agreg.', destino: 'Laboratório', objetivo: 'Qualidade dos agregados', competencia: 'Ensaios e amostragem', dur: '3m', validacao: 'Vaga no laboratório' },
];

export const EXCEL_TEMPLATE_EXAMPLES = [
  {
    trainee: 'Exemplo 01 · Ana M. (SHEQ)',
    tutor: 'Chefia SHEQ',
    cluster: 'Cluster 1',
    onda: 'Onda 1 (Fev–Abr)',
    rot1: 'Produção',
    comp1: 'Leitura de risco em frente de obra; inspeção prévia; comunicação em DDS',
    ent1: '1) Checklist de risco validada; 2) Relatório de 2 inspeções em obra',
    sup1: 'Eng. Responsável Produção',
    status: 'Validado pela Chefia',
  },
  {
    trainee: 'Exemplo 02 · Carlos T. (SINF)',
    tutor: 'Coord. Sistemas',
    cluster: 'Cluster 4',
    onda: 'Única (Fev–Abr)',
    rot1: 'Aprovisionamentos – Materiais',
    comp1: 'Fluxo de requisições; dados mestres ERP; análise de stock crítico',
    ent1: '1) Mapeamento de gargalos ERP; 2) Painel de seguimento de pedidos',
    sup1: 'Chefia Aprovisionamentos',
    status: 'Validado pela Chefia',
  },
  {
    trainee: 'Exemplo 03 · Paulo K. (Metalomecânica)',
    tutor: 'Resp. Oficina',
    cluster: 'Cluster 3',
    onda: 'Única (Mai–Jul)',
    rot1: 'Manutenção',
    comp1: 'Diagnóstico de avarias; ordens de trabalho; manutenção preventiva',
    ent1: '1) Ficha de análise de causa-raiz; 2) Registo de 5 intervenções',
    sup1: 'Supervisor de Manutenção',
    status: 'A validar até 15 Jan',
  },
];

export const TECH_FAMILIES = [
  { familia: 'SHEQ', comp: 'Análise de risco, inspeções, ambiente', formacao: 'HSE operacional + investigação de incidentes', horas: 16, tipo: 'Interna (Piloto)', evidencia: 'Relatórios de inspeção' },
  { familia: 'SINF', comp: 'Suporte, redes, ERP e dados', formacao: 'Fundamentos de redes + Power BI aplicado', horas: 16, tipo: 'Interna / Mista', evidencia: 'Painel ou melhoria entregue' },
  { familia: 'Metalomecânica', comp: 'Fabrico, soldadura e controlo dimensional', formacao: 'Leitura de desenho + controlo de qualidade', horas: 18, tipo: 'Interna (Oficina)', evidencia: 'Peça conforme validada' },
  { familia: 'Laboratório', comp: 'Amostragem, ensaios e normas', formacao: 'Ensaios de solos e betão + relatórios', horas: 16, tipo: 'Interna', evidencia: 'Boletim de ensaio' },
  { familia: 'Planeamento', comp: 'Cronogramas, curva S e desvios', formacao: 'Planeamento de obra + software de obra', horas: 18, tipo: 'Externa / Cert.', evidencia: 'Cronograma com curva S' },
  { familia: 'Gestão de Equipamentos', comp: 'Frota, disponibilidade e custos', formacao: 'Gestão de ativos + manutenção preventiva', horas: 16, tipo: 'Interna / Externa', evidencia: 'Mapa de disponibilidade' },
  { familia: 'Comercial – Orçamentação', comp: 'Medições, custos e propostas', formacao: 'Orçamentação de obra + análise de preços', horas: 14, tipo: 'Interna', evidencia: 'Proposta técnica' },
  { familia: 'Aprovisionamentos (Mat./Peças)', comp: 'Compras, fornecedores e catálogo', formacao: 'Processo de compra + gestão de stock mínimo', horas: 12, tipo: 'Interna', evidencia: 'Processo / Catálogo atualizado' },
];
