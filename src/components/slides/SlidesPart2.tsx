import React, { useState } from 'react';
import { Download } from 'lucide-react';
import {
  SLIDES_META,
  CLUSTERS,
  ROTATION_MATRIX,
  EXCEL_TEMPLATE_EXAMPLES,
} from '../../data/presentationData';
import { SlideFrame } from '../SlideChrome';

/* SLIDE 6: ARQUITETURA EM 4 CAMADAS */
export const Slide06Architecture: React.FC = () => {
  const layers = [
    {
      num: '01',
      name: 'EXPERIÊNCIA',
      question: 'O que o trainee faz',
      color: '#00579D',
      bullets: [
        '2 rotações formais (3 meses cada) com 2 entregáveis concretos validados',
        'Visitas operacionais já integradas nas 3 semanas iniciais',
        'Job shadowing opcional (só se focado na obra/função-alvo em Setembro)',
      ],
      solves: 'Fecha a lacuna de conhecer apenas 1 área durante 12 meses.',
    },
    {
      num: '02',
      name: 'PESSOAS',
      question: 'Com quem aprende',
      color: '#E87722',
      bullets: [
        'Tutor (muitas vezes a chefia direta; acompanhamento ajustado ao tempo real)',
        'Buddy colaborador (2–5 anos de casa, sem qualquer poder de avaliação)',
        'Supervisor de Rotação (chefia recetora durante os 3 meses fora da origem)',
      ],
      solves: 'Separa apoio informal de avaliação técnica e elimina isolamento.',
    },
    {
      num: '03',
      name: 'DESENVOLVIMENTO',
      question: 'Como evolui',
      color: '#0B2545',
      bullets: [
        'Regra 70-20-10: 70% trabalho real, 20% pessoas, 10% formação',
        '3 formações comportamentais mantidas com checklist prática no posto',
        'Plano técnico por família (piloto interno 2027; completo na próxima edição)',
      ],
      solves: 'Substitui formação genérica por competências ligadas ao posto.',
    },
    {
      num: '04',
      name: 'DECISÃO',
      question: 'Como se decide',
      color: '#166534',
      bullets: [
        '3 avaliações digitais (5–7 min no Microsoft Forms) ligadas ao plano de estágio',
        'Grelha transparente de 100 pontos e 3 Comités de Talento (Fev, Jun/Jul, Set)',
        'Critérios conhecidos em Janeiro; decisão comunicada até 30 de Setembro',
      ],
      solves: 'Elimina a perceção de arbitrariedade (42,3% na edição anterior).',
    },
  ];

  return (
    <SlideFrame
      meta={SLIDES_META[5]}
      subtitle="Quatro camadas interligadas que transformam um estágio de acompanhamento numa decisão de talento — sem acrescentar burocracia às chefias."
    >
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {layers.map((layer) => (
          <div
            key={layer.num}
            className="bg-white border border-[#DCE3EC] rounded-lg overflow-hidden grid grid-cols-12 items-stretch"
          >
            <div
              className="col-span-3 p-4 text-white flex flex-col justify-center"
              style={{ backgroundColor: layer.color }}
            >
              <div className="font-mono-num text-[11px] font-semibold opacity-80">CAMADA {layer.num}</div>
              <div className="font-display font-extrabold text-[17px] tracking-tight mt-0.5">{layer.name}</div>
              <div className="text-[12px] text-white/85 mt-0.5">{layer.question}</div>
            </div>
            <div className="col-span-6 p-4 flex flex-col justify-center">
              <ul className="space-y-1 text-[12.5px] text-[#2C353D]">
                {layer.bullets.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>
            <div className="col-span-3 bg-[#F8FAFC] border-l border-[#E2E8F0] p-4 flex flex-col justify-center">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#5B6773] mb-1">Problema que resolve</div>
              <div className="text-[12.5px] font-medium text-[#0B2545] leading-snug">{layer.solves}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#EBF3FA] border border-[#C6DCF0] rounded-lg px-5 py-2.5 text-[12.5px] text-[#0B2545] flex items-center justify-between">
        <span>
          <strong>Princípio anti-burocracia:</strong> Nenhuma camada cria relatórios novos — a experiência usa o trabalho real, as pessoas usam a cadência trimestral e a decisão usa os registos existentes.
        </span>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 7: CADÊNCIA REALISTA DE REUNIÕES E 3 AVALIAÇÕES */
export const Slide07Cadence: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[6]}
      subtitle="Ajustada à falta de tempo dos tutores (frequentemente chefias diretas) e ao calendário real com férias coletivas em Dezembro."
    >
      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Real Calendar & 3 Evaluations */}
        <div className="col-span-7 flex flex-col gap-4">
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E87722] mb-1">
              Porquê ajustar de 4 para 3 avaliações formais
            </div>
            <p className="text-[13px] text-[#2C353D] leading-snug">
              Os trainees ficam <strong>3 semanas em integração (Out)</strong>, entram nas áreas na <strong>4.ª semana</strong> e param nas <strong>férias coletivas da 3.ª semana de Dezembro</strong>. Avaliar em Dezembro seria prematuro. Ajustar para <strong>3 momentos reais</strong> reduz carga administrativa dos tutores e garante a última avaliação em <strong>Julho (antes de Setembro)</strong>.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <span className="font-display font-bold text-[14px] text-[#0B2545]">
                Os 3 Momentos de Avaliação (5–7 min · Microsoft Forms)
              </span>
              <span className="text-[11px] font-mono-num font-semibold text-[#00579D]">Ligada ao Plano de Estágio</span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-3 flex-1">
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-3 flex flex-col justify-between">
                <div>
                  <div className="font-mono-num text-[11px] font-bold text-[#00579D]">AVALIAÇÃO 1</div>
                  <div className="font-display font-bold text-[15px] text-[#0B2545] mt-0.5">Jan / Fev 2027</div>
                </div>
                <p className="text-[12px] text-[#4B5563] leading-snug mt-2">
                  Após ~3 meses efetivos de área (pós-férias coletivas). Mede integração inicial e primeiros entregáveis na origem.
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-3 flex flex-col justify-between">
                <div>
                  <div className="font-mono-num text-[11px] font-bold text-[#E87722]">AVALIAÇÃO 2</div>
                  <div className="font-display font-bold text-[15px] text-[#0B2545] mt-0.5">Abril 2027</div>
                </div>
                <p className="text-[12px] text-[#4B5563] leading-snug mt-2">
                  Fecho da Rotação 1. Inclui contributo do Supervisor da área recetora sobre os 2 entregáveis acordados.
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-3 flex flex-col justify-between">
                <div>
                  <div className="font-mono-num text-[11px] font-bold text-[#166534]">AVALIAÇÃO 3</div>
                  <div className="font-display font-bold text-[15px] text-[#0B2545] mt-0.5">Julho 2027</div>
                </div>
                <p className="text-[12px] text-[#4B5563] leading-snug mt-2">
                  Fecho da Rotação 2 (antes de Setembro). Consolida evolução para o Comité Final de Setembro.
                </p>
              </div>
            </div>

            <div className="text-[11.5px] text-[#5B6773] pt-2 border-t border-[#E2E8F0]">
              <strong>Reunião com Tutor:</strong> Mensal opcional segundo necessidade; <strong>trimestral obrigatória</strong> (30 min) para rever entregáveis, desempenho e plano de melhoria.
            </div>
          </div>
        </div>

        {/* Right: Ideal Flow Forms -> Meeting -> Feedback */}
        <div className="col-span-5 bg-[#0B2545] text-white rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F39200]">
              Fluxo Prático Sem Sobrecarga
            </div>
            <h3 className="font-display font-bold text-[17px] mt-1 mb-3">
              Forms primeiro ou reunião primeiro?
            </h3>
            <div className="space-y-2.5 text-[12.5px]">
              <div className="bg-white/10 border border-white/15 rounded p-3">
                <div className="font-bold text-[#F39200]">Passo 1 · Preparação (5 min · Trainee)</div>
                <div className="text-slate-200 mt-0.5">Trainee lista os entregáveis concluídos face ao plano de estágio.</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded p-3">
                <div className="font-bold text-[#F39200]">Passo 2 · Microsoft Forms (5–7 min · Tutor/Chefia)</div>
                <div className="text-slate-200 mt-0.5">Preenche os 6 critérios (escala 1–5) + 3 perguntas curtas antes ou no fecho da reunião.</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded p-3">
                <div className="font-bold text-[#F39200]">Passo 3 · Consolidação RH (Automática)</div>
                <div className="text-slate-200 mt-0.5">RHD gera a ficha de pontuação e devolve o resultado à Chefia e ao Trainee.</div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded p-3">
                <div className="font-bold text-[#F39200]">Passo 4 · Reunião Trimestral de Devolução (20–30 min)</div>
                <div className="text-slate-200 mt-0.5">O trainee vê a sua nota, percebe o que falta melhorar e tem tempo real para subir a pontuação até Julho.</div>
              </div>
            </div>
          </div>
          <div className="text-[11.5px] text-slate-300 pt-3 border-t border-white/15 mt-2">
            Partilha obrigatória: após a reunião trimestral, o resultado final é confirmado com o RH.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 8: BUDDY, SUPERVISOR DE ROTAÇÃO E JOB SHADOWING */
export const Slide08BuddyAndRoles: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[7]}
      subtitle="Clarificação prática de quem apoia sem avaliar, porque existe o Supervisor de Rotação e quando faz sentido o Job Shadowing."
    >
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left: Buddy Deep Dive */}
        <div className="col-span-5 bg-white border border-[#DCE3EC] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E87722]">Novo Papel a Implementar</div>
                <h3 className="font-display font-bold text-[16px] text-[#0B2545]">Modelo de Buddy Colaborador</h3>
              </div>
              <span className="font-mono-num text-[11px] font-bold bg-[#EBF3FA] text-[#00579D] px-2 py-1 rounded">
                14–20 Buddies (1:1–2)
              </span>
            </div>

            <p className="text-[12px] text-[#4B5563] mt-2.5 leading-snug">
              <strong>Porquê criar:</strong> 9 áreas têm só 1 trainee e os tutores/chefias têm agenda limitada. O Buddy assegura apoio informal, rede interna e adaptação rápida sem receio de avaliação.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded p-2.5">
                <div className="text-[10.5px] font-bold uppercase text-[#166534] mb-1">O que FAZ (20–30m/mês)</div>
                <ul className="text-[11.5px] text-[#1E293B] space-y-1">
                  <li>• Cultura e circuitos informais</li>
                  <li>• Pontes com outras áreas</li>
                  <li>• Dúvidas práticas do dia a dia</li>
                  <li>• Apoio na transição de rotação</li>
                </ul>
              </div>
              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded p-2.5">
                <div className="text-[10.5px] font-bold uppercase text-[#B91C1C] mb-1">O que NÃO FAZ</div>
                <ul className="text-[11.5px] text-[#1E293B] space-y-1">
                  <li>× Não avalia nem classifica</li>
                  <li>× Não reporta desempenho</li>
                  <li>× Não substitui tutor/chefia</li>
                  <li>× Não decide continuidade</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-2.5 text-[11.5px] text-[#2C353D] mt-2">
            <strong>Critério de escolha:</strong> Colaborador com <strong>2 a 5 anos de empresa</strong> (preferencialmente de área vizinha/diferente para abrir rede; ou da mesma área se não tiver qualquer relação hierárquica/avaliativa). Ex-trainees ficam na <em>Peer Network</em>.
          </div>
        </div>

        {/* Right: 5 Roles Matrix + Clarification of Supervisor & Job Shadowing */}
        <div className="col-span-7 flex flex-col gap-3">
          <div className="bg-white border border-[#DCE3EC] rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse text-[12px]">
              <thead>
                <tr className="bg-[#0B2545] text-white text-[10.5px] uppercase tracking-wider">
                  <th className="py-2 px-3">Papel</th>
                  <th className="py-2 px-3">Função Prática</th>
                  <th className="py-2 px-3">Cadência</th>
                  <th className="py-2 px-3">Avalia?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="py-2 px-3 font-bold text-[#0B2545]">Buddy</td>
                  <td className="py-2 px-3 text-[#2C353D]">Integração informal, rede e dúvidas quotidianas</td>
                  <td className="py-2 px-3 font-mono-num text-[11px]">Mensal · 20–30m</td>
                  <td className="py-2 px-3 font-bold text-[#B91C1C]">Não</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold text-[#0B2545]">Tutor (Origem)</td>
                  <td className="py-2 px-3 text-[#2C353D]">Plano de estágio, orientação técnica e melhoria</td>
                  <td className="py-2 px-3 font-mono-num text-[11px]">Trimestral (+ mensal opc.)</td>
                  <td className="py-2 px-3 font-bold text-[#00579D]">Sim · contínua</td>
                </tr>
                <tr className="bg-[#FFFBEB]">
                  <td className="py-2 px-3 font-bold text-[#0B2545]">Supervisor de Rotação</td>
                  <td className="py-2 px-3 text-[#2C353D]">Chefia da área recetora nos 3 meses de rotação</td>
                  <td className="py-2 px-3 font-mono-num text-[11px]">Início e fecho rotação</td>
                  <td className="py-2 px-3 font-bold text-[#E87722]">Sim · entregáveis</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold text-[#0B2545]">Chefia Direta</td>
                  <td className="py-2 px-3 text-[#2C353D]">Prioridades, Forms 5–7m e recomendação (muitas vezes acumula com Tutor)</td>
                  <td className="py-2 px-3 font-mono-num text-[11px]">Jan/Fev · Abr · Jul</td>
                  <td className="py-2 px-3 font-bold text-[#00579D]">Sim · decisão</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-bold text-[#0B2545]">RHD &amp; Formação</td>
                  <td className="py-2 px-3 text-[#2C353D]">Formulários, calibração, comités e devolução</td>
                  <td className="py-2 px-3 font-mono-num text-[11px]">Contínua</td>
                  <td className="py-2 px-3 font-semibold text-[#5B6773]">Consolida apenas</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Two Clarification Boxes */}
          <div className="grid grid-cols-2 gap-3 flex-1">
            <div className="bg-white border border-[#DCE3EC] rounded-lg p-3.5 flex flex-col justify-between">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#E87722]">
                  Esclarecimento · Porque existe Supervisor de Rotação?
                </div>
                <p className="text-[12px] text-[#2C353D] mt-1.5 leading-snug">
                  Na área de origem, o Tutor acompanha o trainee. Mas <strong>durante os 3 meses de rotação noutra área</strong>, o tutor de origem não está no terreno recetor. O <strong>Supervisor de Rotação</strong> não é um cargo novo: é simplesmente o responsável da área recetora que define e valida os 2 entregáveis da rotação.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg p-3.5 flex flex-col justify-between">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#00579D]">
                  Esclarecimento · Job Shadowing faz sentido?
                </div>
                <p className="text-[12px] text-[#2C353D] mt-1.5 leading-snug">
                  <strong>O que é:</strong> observação curta (1–2 sem.) sem entregáveis. Como os trainees já fazem visitas a obras na integração, <strong>não faz sentido repetir visitas genéricas</strong>. Recomenda-se manter em Setembro <strong>apenas direcionado à obra/função-alvo de contratação</strong> (ou suprimir).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 9: ROTAÇÕES, 5 CLUSTERS E MODELO EXCEL INTERATIVO */
export const Slide09RotationsAndExcel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'clusters' | 'matrix' | 'excel'>('clusters');

  const downloadExcelCsv = () => {
    const headers = [
      'Area_Origem',
      'Nome_Trainee',
      'Tutor_Responsavel',
      'Cluster_Afinidade',
      'Onda_Rotacao',
      'Area_Rotacao_1',
      'Competencias_a_Desenvolver_R1',
      'Dois_Entregaveis_R1',
      'Supervisor_Recetor_R1',
      'Area_Rotacao_2',
      'Competencias_a_Desenvolver_R2',
      'Validacao_Chefia_Seguranca',
    ];
    const rows = [
      ['SHEQ', 'Exemplo Trainee 01', 'Chefia SHEQ', 'Cluster 1', 'Onda 1 (Fev-Abr)', 'Produção', 'Leitura de risco em frente de obra; inspeção prévia', '1) Checklist risco validada; 2) Relatório 2 inspeções', 'Eng. Produção', 'Laboratório', 'Amostragem e ensaios de qualidade', 'Validado'],
      ['SINF', 'Exemplo Trainee 02', 'Coord. Sistemas', 'Cluster 4', 'Única (Fev-Abr)', 'Aprovisionamentos - Materiais', 'Fluxo de compras ERP; análise de stock crítico', '1) Mapeamento gargalos ERP; 2) Painel pedidos', 'Chefia Aprov.', 'Aprovisionamentos - Peças', 'Catálogo técnico e codificação', 'Validado'],
      ['Metalomecânica', 'Exemplo Trainee 03', 'Resp. Oficina', 'Cluster 3', 'Única (Mai-Jul)', 'Manutenção', 'Diagnóstico de avarias; manutenção preventiva', '1) Análise causa-raiz; 2) Registo 5 intervenções', 'Sup. Manutenção', 'Gestão de Equipamentos', 'Indicadores de disponibilidade de frota', 'Pendente Chefia'],
      ['', '', '', '', '', '', '', '', '', '', '', ''],
    ];
    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'START_ME_2026-2027_Modelo_Rotacoes_Chefias.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <SlideFrame
      meta={SLIDES_META[8]}
      subtitle="Rotações validadas pelas chefias e tutores dentro de 5 clusters de afinidade técnica, com modelo Excel pronto a enviar."
    >
      {/* Interactive Tabs + Download CSV */}
      <div className="flex items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-1 p-1 bg-[#E8EEF5] rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('clusters')}
            className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'clusters' ? 'bg-[#0B2545] text-white' : 'text-[#2C353D] hover:text-[#0B2545]'
            }`}
          >
            5 Clusters de Afinidade
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'matrix' ? 'bg-[#0B2545] text-white' : 'text-[#2C353D] hover:text-[#0B2545]'
            }`}
          >
            Matriz Proposta (13 Combinações)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('excel')}
            className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'excel' ? 'bg-[#E87722] text-white' : 'text-[#2C353D] hover:text-[#0B2545]'
            }`}
          >
            Exemplo Preenchido · Modelo Excel
          </button>
        </div>

        <button
          type="button"
          onClick={downloadExcelCsv}
          className="flex items-center gap-2 px-3.5 py-1.5 bg-[#00579D] hover:bg-[#0B2545] text-white text-[12px] font-semibold rounded-lg transition-colors whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Descarregar Modelo Excel (.csv)</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'clusters' && (
        <div className="grid grid-cols-3 gap-3.5 flex-1 min-h-0">
          {CLUSTERS.map((c) => (
            <div key={c.id} className="bg-white border border-[#DCE3EC] rounded-lg p-4 flex flex-col justify-between">
              <div>
                <div className="text-[10.5px] font-mono-num font-bold uppercase text-[#E87722]">{c.id}</div>
                <h4 className="font-display font-bold text-[14.5px] text-[#0B2545] mt-0.5 leading-snug">{c.name}</h4>
                <div className="mt-2 text-[12px] font-medium text-[#00579D] leading-snug">
                  {c.areas.join(' · ')}
                </div>
                <p className="text-[12px] text-[#4B5563] mt-2 leading-snug">{c.rationale}</p>
              </div>
              <div className="text-[11px] text-[#5B6773] pt-2 mt-2 border-t border-[#E2E8F0]">
                {c.rule}
              </div>
            </div>
          ))}
          <div className="bg-[#0B2545] text-white rounded-lg p-4 flex flex-col justify-between">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#F39200]">Regra de Operação</div>
              <h4 className="font-display font-bold text-[15px] mt-1">Como a Chefia e o Tutor decidem</h4>
              <p className="text-[12.5px] text-slate-200 mt-2 leading-snug">
                O modelo não impõe destinos cegos: o RHD envia o <strong>ficheiro Excel estruturado</strong> e cada chefia/tutor indica em que áreas do cluster o trainee passa, as 3 competências e os 2 entregáveis.
              </p>
            </div>
            <div className="text-[11.5px] text-[#F39200] font-semibold pt-2 border-t border-white/15">
              Prazo de validação das chefias: 15 de Janeiro de 2027
            </div>
          </div>
        </div>
      )}

      {activeTab === 'matrix' && (
        <div className="bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex-1 flex flex-col">
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[#0B2545] text-white text-[10.5px] uppercase tracking-wider">
                  <th className="py-2 px-3">Área Origem</th>
                  <th className="py-2 px-3">Rotação Possível</th>
                  <th className="py-2 px-3">Objetivo Operacional</th>
                  <th className="py-2 px-3">Competência-Alvo</th>
                  <th className="py-2 px-3">Duração</th>
                  <th className="py-2 px-3">Condição de Validação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {ROTATION_MATRIX.map((r, i) => (
                  <tr key={i} className={i % 2 === 1 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                    <td className="py-1.5 px-3 font-bold text-[#0B2545]">{r.origem}</td>
                    <td className="py-1.5 px-3 font-semibold text-[#00579D]">{r.destino}</td>
                    <td className="py-1.5 px-3 text-[#2C353D]">{r.objetivo}</td>
                    <td className="py-1.5 px-3 text-[#2C353D]">{r.competencia}</td>
                    <td className="py-1.5 px-3 font-mono-num text-[#E87722] font-semibold">{r.dur}</td>
                    <td className="py-1.5 px-3 text-[#5B6773]">{r.validacao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-3.5 py-2 bg-[#F8FAFC] border-t border-[#DCE3EC] text-[11px] text-[#5B6773]">
            13 combinações propostas para 12 áreas; Aprovisionamentos (Materiais e Peças) roda no Cluster 4 conforme validação da chefia.
          </div>
        </div>
      )}

      {activeTab === 'excel' && (
        <div className="bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex-1 flex flex-col justify-between">
          <div>
            <div className="bg-[#166534] text-white px-4 py-2 flex items-center justify-between text-[12px]">
              <span className="font-bold">Modelo Excel para Envio às Chefias e Tutores (Exemplo Preenchido)</span>
              <span className="font-mono-num text-[11px]">Folha de Planeamento de Rotações · Entrega até 15 Jan</span>
            </div>
            <table className="w-full text-left border-collapse text-[12px]">
              <thead>
                <tr className="bg-[#F1F5F9] border-b border-[#DCE3EC] text-[10.5px] uppercase tracking-wider text-[#4B5563]">
                  <th className="py-2.5 px-3">Trainee &amp; Origem</th>
                  <th className="py-2.5 px-3">Tutor / Cluster</th>
                  <th className="py-2.5 px-3">Onda &amp; Destino R1</th>
                  <th className="py-2.5 px-3">Competências a Desenvolver</th>
                  <th className="py-2.5 px-3">2 Entregáveis Concretos</th>
                  <th className="py-2.5 px-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {EXCEL_TEMPLATE_EXAMPLES.map((ex, i) => (
                  <tr key={i} className="align-top">
                    <td className="py-3 px-3 font-bold text-[#0B2545]">{ex.trainee}</td>
                    <td className="py-3 px-3">
                      <div className="font-medium text-[#2C353D]">{ex.tutor}</div>
                      <div className="text-[11px] font-mono-num text-[#00579D]">{ex.cluster}</div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-[#E87722]">{ex.rot1}</div>
                      <div className="text-[11px] text-[#5B6773]">{ex.onda} · Sup: {ex.sup1}</div>
                    </td>
                    <td className="py-3 px-3 text-[#2C353D]">{ex.comp1}</td>
                    <td className="py-3 px-3 text-[#2C353D]">{ex.ent1}</td>
                    <td className="py-3 px-3 font-semibold text-[#166534] text-[11.5px]">{ex.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#FDF7F2] border-t border-[#F2D5BC] px-4 py-3 text-[12px] text-[#0B2545]">
            <strong>Como funciona na prática:</strong> RHD envia este mapa pré-preenchido com o nome do trainee e cluster sugerido. A chefia/tutor apenas confirma ou ajusta a área destino, as competências e indica quem supervisiona na área recetora.
          </div>
        </div>
      )}
    </SlideFrame>
  );
};

/* SLIDE 10: COMITÉS DE TALENTO, CRITÉRIOS E TAXAS */
export const Slide10CommitteesAndCriteria: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[9]}
      subtitle="O que é o Comité de Talento, quais as regras transparentes desde Janeiro e como as 3 taxas distinguem mérito de vaga disponível."
    >
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left: Committee Explained */}
        <div className="col-span-5 bg-white border border-[#DCE3EC] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#00579D]">O que é e como funciona</div>
            <h3 className="font-display font-bold text-[16px] text-[#0B2545] mt-0.5">Comité de Talento (3 Sessões)</h3>
            <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
              É o fórum de calibração (15 min/trainee) onde a informação já recolhida (Forms, entregáveis, rotação) se transforma em decisão registada em ata. <strong>O comité não avalia do zero — calibra e decide.</strong>
            </p>

            <div className="space-y-2 mt-3">
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-2.5">
                <div className="flex justify-between text-[11.5px] font-bold text-[#0B2545]">
                  <span>1.º Comité · Fevereiro 2027</span>
                  <span className="text-[#00579D]">Leitura inicial</span>
                </div>
                <div className="text-[11.5px] text-[#5B6773] mt-0.5">Identifica cedo quem está acima, dentro ou abaixo do esperado.</div>
              </div>
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-2.5">
                <div className="flex justify-between text-[11.5px] font-bold text-[#0B2545]">
                  <span>2.º Comité · Junho/Julho 2027</span>
                  <span className="text-[#E87722]">Mapa de prontidão</span>
                </div>
                <div className="text-[11.5px] text-[#5B6773] mt-0.5">Pré-seleção de continuidade e planos de recuperação atempados.</div>
              </div>
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-2.5">
                <div className="flex justify-between text-[11.5px] font-bold text-[#0B2545]">
                  <span>3.º Comité · Setembro 2027</span>
                  <span className="text-[#166534]">Decisão final</span>
                </div>
                <div className="text-[11.5px] text-[#5B6773] mt-0.5">Recomendação formal, cruzamento com vagas e aviso até 30 Set.</div>
              </div>
            </div>
          </div>

          <div className="text-[11.5px] text-[#2C353D] pt-2.5 border-t border-[#E2E8F0]">
            <strong>Participantes:</strong> RHD &amp; Formação (modera), Chefia Direta, Tutor e Direção (validação final).
          </div>
        </div>

        {/* Middle: 6 Requirements + 4 Bands */}
        <div className="col-span-4 bg-white border border-[#DCE3EC] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E87722]">Regras conhecidas em Janeiro</div>
            <h3 className="font-display font-bold text-[16px] text-[#0B2545] mt-0.5 mb-2.5">Requisitos &amp; Faixas</h3>

            <div className="grid grid-cols-2 gap-2 text-[11.5px] mb-3">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2">
                <div className="text-[#5B6773]">Nota global</div>
                <div className="font-mono-num font-bold text-[14px] text-[#0B2545]">≥ 70%</div>
              </div>
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2">
                <div className="text-[#5B6773]">Nota técnica</div>
                <div className="font-mono-num font-bold text-[14px] text-[#0B2545]">≥ 60%</div>
              </div>
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2">
                <div className="text-[#5B6773]">Participação</div>
                <div className="font-mono-num font-bold text-[14px] text-[#0B2545]">≥ 80%</div>
              </div>
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded p-2">
                <div className="text-[#5B6773]">Conduta &amp; Rotações</div>
                <div className="font-bold text-[12px] text-[#0B2545]">Concluídas / Limpa</div>
              </div>
            </div>

            <div className="space-y-1.5 text-[11.5px]">
              <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#F0FDF4] border border-[#BBF7D0] rounded">
                <span className="font-mono-num font-bold text-[#166534]">85 – 100%</span>
                <span className="font-semibold text-[#0B2545]">Pronto (Recomendação direta)</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#EBF3FA] border border-[#C6DCF0] rounded">
                <span className="font-mono-num font-bold text-[#00579D]">70 – 84%</span>
                <span className="font-semibold text-[#0B2545]">Elegível (c/ plano de desenvolvimento)</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FFFBEB] border border-[#FDE68A] rounded">
                <span className="font-mono-num font-bold text-[#B45309]">60 – 69%</span>
                <span className="font-semibold text-[#0B2545]">Em observação</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FEF2F2] border border-[#FECACA] rounded">
                <span className="font-mono-num font-bold text-[#B91C1C]">&lt; 60%</span>
                <span className="font-semibold text-[#0B2545]">Não elegível</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FDF7F2] border border-[#F2D5BC] rounded p-2.5 text-[11.5px] text-[#0B2545] font-medium">
            <strong>Regra essencial:</strong> A nota NÃO garante vaga automaticamente. A contratação depende de <strong>vaga aprovada, necessidade da área e orçamento</strong>.
          </div>
        </div>

        {/* Right: The 3 Rates Simplified */}
        <div className="col-span-3 bg-[#0B2545] text-white rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F39200]">Cálculo exclusivo do RHD</div>
            <h3 className="font-display font-bold text-[15px] mt-0.5">3 Taxas de Fecho (Zero trabalho p/ Tutores)</h3>
            <p className="text-[11.5px] text-slate-300 mt-1.5 leading-snug">
              Os tutores nunca calculam taxas. No 3.º Comité, o RHD reporta ao CEO 3 indicadores simples para separar <strong>mérito</strong> de <strong>vagas</strong>:
            </p>
            <div className="space-y-2.5 mt-3 text-[11.5px]">
              <div className="bg-white/10 rounded p-2.5">
                <div className="font-bold text-[#F39200]">1. Taxa de Elegibilidade</div>
                <div className="text-slate-200 mt-0.5">Quantos cumpriram os mínimos (≥70%). Mede a qualidade do grupo.</div>
              </div>
              <div className="bg-white/10 rounded p-2.5">
                <div className="font-bold text-[#F39200]">2. Taxa de Recomendação</div>
                <div className="text-slate-200 mt-0.5">Quantos o Comité recomendou para ficar na empresa.</div>
              </div>
              <div className="bg-white/10 rounded p-2.5">
                <div className="font-bold text-[#F39200]">3. Continuidade Efetiva</div>
                <div className="text-slate-200 mt-0.5">Quantos assinaram contrato em Outubro face às vagas abertas.</div>
              </div>
            </div>
          </div>
          <div className="text-[11px] text-slate-300 pt-2 border-t border-white/15">
            Só existem valores reais após o 3.º Comité em Setembro.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
