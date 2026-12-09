import React from 'react';
import {
  SLIDES_META,
  INITIAL_PLAN_ROWS,
  IMMEDIATE_DECISIONS,
  DIAGNOSTIC_DATA,
  POPULATION_AREAS,
} from '../../data/presentationData';
import { SlideFrame, MotaEngilLogo, StartMeBrandLockup } from '../SlideChrome';

/* SLIDE 1: CAPA EXECUTIVA */
export const Slide01Cover: React.FC = () => {
  return (
    <SlideFrame meta={SLIDES_META[0]}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <MotaEngilLogo variant="dark" />
          <div className="h-8 w-px bg-white/20" />
          <StartMeBrandLockup />
        </div>
        <div className="text-right text-[12px] text-slate-300 tracking-[0.12em] uppercase">
          Direção de Recursos Humanos &amp; Formação
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10 items-center my-auto py-4">
        <div className="col-span-7 pr-4">
          <div className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#F39200] mb-3">
            START@ME · Edição 2026/2027 · Apresentação Executiva ao CEO
          </div>
          <h1 className="font-display font-extrabold text-[44px] leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance]">
            Programa de Desenvolvimento e Retenção de Talento
          </h1>
          <div className="w-16 h-1 bg-[#E87722] my-5" />
          <p className="text-[17px] leading-[1.55] text-slate-200 max-w-[600px]">
            Plano de atividades (Dezembro de 2026 a Outubro de 2027), arquitetura de rotações e tutoria, grelha de avaliação de 100 pontos e calendário de decisão de continuidade.
          </p>
        </div>

        <div className="col-span-5 bg-[#0F315B] border border-white/15 rounded-lg p-7">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F39200] pb-3 border-b border-white/15">
            O que esta sessão decide
          </div>
          <ol className="mt-4 space-y-3.5 text-[14.5px] text-slate-100">
            <li className="flex gap-3">
              <span className="font-mono-num text-[#F39200] font-semibold">01</span>
              <span>Plano de atividades ajustado ao ciclo real de 12 meses e arranque em Fevereiro</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono-num text-[#F39200] font-semibold">02</span>
              <span>Arquitetura de rotações em clusters, modelo de Buddy e papel do Supervisor</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono-num text-[#F39200] font-semibold">03</span>
              <span>Grelha de 100 pontos ligada ao Microsoft Forms (3 avaliações até Julho)</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono-num text-[#F39200] font-semibold">04</span>
              <span>Comités de Talento, regras de continuidade e comunicação até 30 de Setembro</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono-num text-[#F39200] font-semibold">05</span>
              <span>Roteiro de piloto vs. próxima edição (Plano Técnico, Projeto Final e 360º)</span>
            </li>
          </ol>
        </div>
      </div>

      <div className="pt-5 border-t border-white/15 grid grid-cols-4 gap-6">
        <div>
          <div className="font-display font-extrabold text-[30px] leading-none text-white tabular-nums">27</div>
          <div className="text-[11.5px] text-slate-300 tracking-[0.1em] uppercase mt-1.5">Trainees ativos</div>
        </div>
        <div>
          <div className="font-display font-extrabold text-[30px] leading-none text-white tabular-nums">15</div>
          <div className="text-[11.5px] text-slate-300 tracking-[0.1em] uppercase mt-1.5">Áreas operacionais e suporte</div>
        </div>
        <div>
          <div className="font-display font-extrabold text-[30px] leading-none text-[#F39200] tabular-nums">Mês 3 / 12</div>
          <div className="text-[11.5px] text-slate-300 tracking-[0.1em] uppercase mt-1.5">Ciclo Dez 2026 – Out 2027</div>
        </div>
        <div>
          <div className="font-display font-extrabold text-[30px] leading-none text-white tabular-nums">3 Comités</div>
          <div className="text-[11.5px] text-slate-300 tracking-[0.1em] uppercase mt-1.5">Fev · Jun/Jul · Set 2027</div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 2: PONTO ATUAL (MÊS 3 DE 12) */
export const Slide02CurrentState: React.FC = () => {
  const months = [
    { m: 'OUT 26', state: 'done' },
    { m: 'NOV 26', state: 'done' },
    { m: 'DEZ 26', state: 'now' },
    { m: 'JAN 27', state: 'next' },
    { m: 'FEV 27', state: 'future' },
    { m: 'MAR 27', state: 'future' },
    { m: 'ABR 27', state: 'future' },
    { m: 'MAI 27', state: 'future' },
    { m: 'JUN 27', state: 'future' },
    { m: 'JUL 27', state: 'future' },
    { m: 'AGO 27', state: 'future' },
    { m: 'SET 27', state: 'future' },
    { m: 'OUT 27', state: 'end' },
  ];

  return (
    <SlideFrame
      meta={SLIDES_META[1]}
      subtitle="O programa arrancou em Outubro de 2026 (3 semanas de integração + entrada nas áreas) e fecha em Outubro de 2027. Estamos no Mês 3."
    >
      {/* Timeline Progress Bar */}
      <div className="bg-white border border-[#DCE3EC] rounded-lg p-4">
        <div className="flex items-center justify-between text-[12px] font-semibold text-[#0B2545] mb-2.5">
          <span>Linha temporal do ciclo 2026/2027 · Ponto de situação atual</span>
          <span className="font-mono-num text-[#E87722]">Mês 3 de 12 · Dezembro 2026 (Pré-férias coletivas)</span>
        </div>
        <div className="grid grid-cols-13 gap-1.5">
          {months.map((item) => {
            const bg =
              item.state === 'done'
                ? 'bg-[#00579D] text-white'
                : item.state === 'now'
                ? 'bg-[#E87722] text-white ring-2 ring-[#E87722]/30'
                : item.state === 'next'
                ? 'bg-[#0B2545] text-white'
                : item.state === 'end'
                ? 'bg-[#166534] text-white'
                : 'bg-[#E8EEF5] text-[#4B5563]';
            return (
              <div key={item.m} className={`py-2 px-1 rounded text-center font-mono-num text-[10.5px] font-semibold ${bg}`}>
                {item.m}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 Columns */}
      <div className="grid grid-cols-3 gap-5 flex-1 my-4">
        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col">
          <div className="h-1 w-10 bg-[#00579D] mb-3" />
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00579D]">Já feito · Out – Nov 2026</div>
          <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1 mb-3">Integração &amp; Base Inicial</h3>
          <ul className="space-y-2.5 text-[13.5px] text-[#2C353D] leading-snug">
            <li>• 3 semanas de integração cultural, regras e visitas a várias obras/unidades.</li>
            <li>• Entrega dos 27 trainees às 15 áreas na 4.ª semana.</li>
            <li>• Tutores definidos logo no início do programa (em muitos casos, a chefia direta).</li>
            <li>• Acessos, equipamentos e primeiras tarefas operacionais.</li>
          </ul>
        </div>

        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col">
          <div className="h-1 w-10 bg-[#E87722] mb-3" />
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E87722]">Em curso · Dez 2026 – Jan 2027</div>
          <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1 mb-3">Arquitetura &amp; Preparação</h3>
          <ul className="space-y-2.5 text-[13.5px] text-[#2C353D] leading-snug">
            <li>• Pausa de férias coletivas na 3.ª semana de Dezembro.</li>
            <li>• Implementação de <strong>4 formulários trimestrais de satisfação</strong> (antes era semestral).</li>
            <li>• Validação de rotações em clusters via modelo Excel pelas chefias e tutores.</li>
            <li>• Nomeação de Buddies e Supervisores de Rotação e comunicação de critérios.</li>
          </ul>
        </div>

        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col">
          <div className="h-1 w-10 bg-[#0B2545] mb-3" />
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B2545]">Em decisão · Fev – Out 2027</div>
          <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1 mb-3">Desenvolvimento &amp; Continuidade</h3>
          <ul className="space-y-2.5 text-[13.5px] text-[#2C353D] leading-snug">
            <li>• 2 rotações formais (3 meses cada) com entregáveis concretos.</li>
            <li>• <strong>3 avaliações digitais de desempenho</strong> (5–7 min, ligadas ao plano de estágio).</li>
            <li>• 3 Comités de Talento para calibrar mérito e preparar vagas.</li>
            <li>• Decisão comunicada até <strong>30 de Setembro</strong> · Assinatura de contrato em Outubro.</li>
          </ul>
        </div>
      </div>

      {/* Executive Bottom Strip */}
      <div className="bg-[#0B2545] text-white rounded-lg px-6 py-3.5 flex items-center justify-between gap-6">
        <div className="text-[13.5px]">
          <span className="text-[#F39200] font-bold uppercase tracking-wider text-[11px] mr-3">Mensagem ao CEO</span>
          O programa não precisa de mais burocracia — precisa de critérios objetivos desde Janeiro para decidir com rigor em Setembro.
        </div>
        <div className="text-[11.5px] text-slate-300 shrink-0 font-mono-num">
          Nota: Datas contratuais oficiais a confirmar
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 3: PLANO DE ATIVIDADES INICIAL + 5 DECISÕES */
export const Slide03InitialPlan: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[2]}
      subtitle="Visão executiva do que acontece mês a mês (Dezembro 2026 – Outubro 2027) e das 5 decisões necessárias para desbloquear Fevereiro."
    >
      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Activity Plan Table */}
        <div className="col-span-8 bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col">
          <div className="bg-[#0B2545] text-white px-4 py-2.5 flex items-center justify-between">
            <span className="font-display font-bold text-[13px]">Plano de Atividades · Meses, Marcos e Entregas</span>
            <span className="text-[11px] text-slate-300">Ciclo Out 2026 – Out 2027</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE3EC] bg-[#F1F5F9] text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                  <th className="py-2 px-3 w-[18%]">Período</th>
                  <th className="py-2 px-3 w-[52%]">O que acontece no terreno</th>
                  <th className="py-2 px-3 w-[30%]">Marco &amp; Responsável</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[12.5px]">
                {INITIAL_PLAN_ROWS.map((row) => (
                  <tr key={row.fase} className="align-top">
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-[#0B2545]">{row.periodo}</div>
                      <div className="text-[11px] font-mono-num text-[#E87722] font-semibold">{row.meses} · {row.fase}</div>
                    </td>
                    <td className="py-2.5 px-3 text-[#2C353D] leading-snug">{row.acontece}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-[#00579D]">{row.marco}</div>
                      <div className="text-[11px] text-[#5B6773] mt-0.5">{row.responsavel}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: 5 Decisions */}
        <div className="col-span-4 bg-[#FDF7F2] border border-[#F2D5BC] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E87722]">Desbloqueio de Fevereiro</div>
            <h3 className="font-display font-bold text-[16px] text-[#0B2545] mt-0.5 mb-3">
              5 Decisões Imediatas
            </h3>
            <div className="space-y-2.5">
              {IMMEDIATE_DECISIONS.map((d) => (
                <div key={d.num} className="bg-white border border-[#E6DCD2] rounded p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <span className="font-mono-num text-[11px] font-bold bg-[#0B2545] text-white w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5">
                        {d.num}
                      </span>
                      <div>
                        <div className="font-semibold text-[12.5px] text-[#0B2545] leading-tight">{d.title}</div>
                        <div className="text-[11.5px] text-[#5B6773] leading-snug mt-0.5">{d.detail}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10.5px] font-mono-num text-[#00579D] font-semibold mt-1.5 pt-1 border-t border-slate-100">
                    <span>{d.owner}</span>
                    <span className="text-[#E87722]">{d.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 4: DIAGNÓSTICO ANTERIOR (6 VS 11 MESES) */
export const Slide04Diagnostic: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[3]}
      subtitle="Comparação da edição anterior aos 6 meses (n = 29) e aos 11 meses (n = 26). Experiência global positiva, mas lacuna crítica em avaliação e clareza."
    >
      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Table */}
        <div className="col-span-7 bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col">
          <div className="bg-[#0B2545] text-white px-4 py-2.5 flex justify-between items-center">
            <span className="font-display font-bold text-[13px]">Indicadores da Edição Anterior (6 vs. 11 Meses)</span>
            <span className="text-[11px] text-slate-300">5 melhoraram · 2 agravaram · 1 estável</span>
          </div>
          <table className="w-full text-left border-collapse flex-1">
            <thead>
              <tr className="border-b border-[#DCE3EC] bg-[#F1F5F9] text-[11px] uppercase tracking-wider text-[#4B5563]">
                <th className="py-2 px-3.5">Indicador</th>
                <th className="py-2 px-3 text-right">6 Meses</th>
                <th className="py-2 px-3 text-right">11 Meses</th>
                <th className="py-2 px-3.5 text-right">Variação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[12.5px]">
              {DIAGNOSTIC_DATA.map((row) => {
                const deltaColor =
                  row.status === 'good'
                    ? 'text-[#166534]'
                    : row.status === 'bad'
                    ? 'text-[#B91C1C]'
                    : 'text-[#B45309]';
                return (
                  <tr key={row.label}>
                    <td className="py-2 px-3.5 font-medium text-[#132238]">{row.label}</td>
                    <td className="py-2 px-3 text-right font-mono-num text-[#5B6773]">{row.m6}</td>
                    <td className="py-2 px-3 text-right font-mono-num font-semibold text-[#0B2545]">{row.m11}</td>
                    <td className={`py-2 px-3.5 text-right font-mono-num font-bold ${deltaColor}`}>{row.delta}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-3.5 py-2 bg-[#F8FAFC] border-t border-[#DCE3EC] text-[11px] text-[#5B6773]">
            Leitura rigorosa: amostras distintas (n=29 e n=26); lê-se a direção da mudança, não causalidade direta.
          </div>
        </div>

        {/* Preserve vs Close */}
        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#166534] mb-2">
              O que preservamos e reforçamos (5 práticas)
            </div>
            <ul className="space-y-1.5 text-[12.5px] text-[#2C353D] leading-snug">
              <li>✓ <strong>Satisfação passa a trimestral</strong> (4 momentos fixos; antes era semestral).</li>
              <li>✓ <strong>Tutor próximo</strong> com acompanhamento alinhado ao tempo real da chefia.</li>
              <li>✓ <strong>3 formações comportamentais</strong> com verificação prática simples no posto.</li>
              <li>✓ <strong>Painel de indicadores</strong> alimentado diretamente pelos formulários trimestrais.</li>
              <li>✓ <strong>Matriz de riscos</strong> ligada aos alertas reais de satisfação e desempenho.</li>
            </ul>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              O que fechamos nesta edição (5 lacunas críticas)
            </div>
            <ul className="space-y-1.5 text-[12.5px] text-[#2C353D] leading-snug">
              <li>• <strong>Sem rotações:</strong> trainee conhecia só 1 área durante 12 meses.</li>
              <li>• <strong>Sem Buddy formal:</strong> integração dependia da sorte da equipa.</li>
              <li>• <strong>Avaliação vaga:</strong> era só transversal; agora é <strong>vinculada ao plano de estágio</strong>.</li>
              <li>• <strong>Perceção de arbitrariedade:</strong> 42,3% não sabiam como eram avaliados.</li>
              <li>• <strong>Formação igual para todos:</strong> inicia-se desenho técnico por família (piloto/2027–28).</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 5: POPULAÇÃO ATUAL (27 TRAINEES EM 15 ÁREAS) */
export const Slide05Population: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[4]}
      subtitle="A concentração desigual por área exige rotação em ondas para SHEQ e rede de apoio (Buddy) para as 9 áreas com trainee único."
    >
      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Horizontal Bar Chart */}
        <div className="col-span-8 bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] mb-2">
            <span className="font-display font-bold text-[14px] text-[#0B2545]">Distribuição dos 27 Trainees pelas 15 Áreas</span>
            <span className="text-[11.5px] font-mono-num text-[#5B6773]">Total = 27</span>
          </div>
          <div className="space-y-1.5 flex-1 flex flex-col justify-center">
            {POPULATION_AREAS.map((item) => {
              const widthPct = (item.count / 6) * 100;
              const barColor =
                item.count === 6
                  ? 'bg-[#E87722]'
                  : item.count >= 2
                  ? 'bg-[#00579D]'
                  : 'bg-[#94A3B8]';
              return (
                <div key={item.area} className="grid grid-cols-12 items-center gap-2 text-[12px]">
                  <div className="col-span-4 font-medium text-[#132238] truncate">{item.area}</div>
                  <div className="col-span-5 bg-[#F1F5F9] h-4 rounded-sm overflow-hidden">
                    <div className={`h-full ${barColor} rounded-sm`} style={{ width: `${widthPct}%` }} />
                  </div>
                  <div className="col-span-1 font-mono-num font-bold text-[#0B2545] text-right">{item.count}</div>
                  <div className="col-span-2 text-[10.5px] text-[#5B6773] truncate">{item.count === 6 ? '2 ondas' : item.count >= 2 ? 'Pares' : 'Individual'}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Implications */}
        <div className="col-span-4 flex flex-col gap-4 justify-between">
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-5">
            <div className="font-display font-extrabold text-[32px] text-[#E87722] leading-none tabular-nums">22%</div>
            <div className="font-display font-bold text-[15px] text-[#0B2545] mt-1.5">SHEQ concentra 6 trainees</div>
            <p className="text-[13px] text-[#5B6773] mt-1.5 leading-snug">
              Rodar 6 pessoas no mesmo mês paralisaria a equipa e esgotaria vagas nas áreas recetoras. Solução: <strong>rotação em duas ondas (3 na Onda 1 + 3 na Onda 2)</strong>.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-lg p-5">
            <div className="font-display font-extrabold text-[32px] text-[#0B2545] leading-none tabular-nums">9 áreas</div>
            <div className="font-display font-bold text-[15px] text-[#0B2545] mt-1.5">Apenas 1 trainee na área</div>
            <p className="text-[13px] text-[#5B6773] mt-1.5 leading-snug">
              Não há conflito de capacidade para rodar, mas existe risco de isolamento. Solução: <strong>Buddy formal</strong> e <strong>Peer Network aos 6 meses</strong>.
            </p>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-lg p-5">
            <div className="font-display font-extrabold text-[32px] text-[#00579D] leading-none tabular-nums">3 áreas</div>
            <div className="font-display font-bold text-[15px] text-[#0B2545] mt-1.5">Com 2 ou 3 trainees</div>
            <p className="text-[13px] text-[#5B6773] mt-1.5 leading-snug">
              SINF (3), Metalomecânica (3), Laboratório (2), Novicer (2) e Comercial (2) permitem pares naturais de aprendizagem e partilha eficiente de tutor.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};
