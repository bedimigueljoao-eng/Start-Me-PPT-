import React, { useState } from 'react';
import {
  SLIDES_META,
  TECH_FAMILIES,
} from '../../data/presentationData';
import { SlideFrame, MotaEngilLogo } from '../SlideChrome';

/* SLIDE 11: GRELHA DE 100 PONTOS & SIMULAÇÃO PRÁTICA INTERATIVA */
export const Slide11Simulator: React.FC = () => {
  const [mode, setMode] = useState<'atual' | 'futuro'>('atual');
  const [scores, setScores] = useState({
    entrega: 4,
    tecnica: 4,
    evolucao: 4,
    autonomia: 3,
    comunicacao: 4,
    conduta: 5,
    projeto: 4,
  });

  const weights =
    mode === 'atual'
      ? { entrega: 30, tecnica: 20, evolucao: 15, autonomia: 15, comunicacao: 10, conduta: 10, projeto: 0 }
      : { entrega: 25, tecnica: 20, evolucao: 15, autonomia: 15, comunicacao: 10, conduta: 10, projeto: 5 };

  const criteriaList = [
    { key: 'entrega' as const, label: '01. Entrega e qualidade (Plano de estágio)', source: 'Chefia / Supervisor', weight: weights.entrega },
    { key: 'tecnica' as const, label: '02. Domínio técnico da família', source: 'Tutor / Supervisor', weight: weights.tecnica },
    { key: 'evolucao' as const, label: '03. Aprendizagem e evolução', source: 'Tutor + RHD', weight: weights.evolucao },
    { key: 'autonomia' as const, label: '04. Autonomia e resolução de problemas', source: 'Chefia / Supervisor', weight: weights.autonomia },
    { key: 'comunicacao' as const, label: '05. Comunicação e trabalho em equipa', source: 'Tutor / Equipa', weight: weights.comunicacao },
    { key: 'conduta' as const, label: '06. Responsabilidade, ética e SHEQ', source: 'Chefia + RHD', weight: weights.conduta },
    ...(mode === 'futuro'
      ? [{ key: 'projeto' as const, label: '07. Projeto final e defesa (Futura)', source: 'Júri / Patrocinador', weight: weights.projeto }]
      : []),
  ];

  // Conversion: score 1..5 -> (score / 5) * weight
  const totalPoints = criteriaList.reduce((acc, c) => acc + (scores[c.key] / 5) * c.weight, 0);
  const techPct = (scores.tecnica / 5) * 100;

  const band =
    totalPoints >= 85 && techPct >= 60
      ? { name: 'Pronto para continuidade', sub: 'Recomendação direta (se houver vaga e orçamento)', bg: 'bg-[#F0FDF4] border-[#BBF7D0]', text: 'text-[#166534]' }
      : totalPoints >= 70 && techPct >= 60
      ? { name: 'Elegível', sub: 'Cumpre mínimos · plano de desenvolvimento focado', bg: 'bg-[#EBF3FA] border-[#C6DCF0]', text: 'text-[#00579D]' }
      : totalPoints >= 60
      ? { name: 'Em observação', sub: 'Sem recomendação atual · requer recuperação até Julho', bg: 'bg-[#FFFBEB] border-[#FDE68A]', text: 'text-[#B45309]' }
      : { name: 'Não elegível', sub: 'Abaixo dos requisitos mínimos definidos', bg: 'bg-[#FEF2F2] border-[#FECACA]', text: 'text-[#B91C1C]' };

  const weakest = [...criteriaList].sort((a, b) => scores[a.key] - scores[b.key])[0];

  const applyPreset = (preset: 'top' | 'mid' | 'low') => {
    if (preset === 'top') {
      setScores({ entrega: 5, tecnica: 4, evolucao: 5, autonomia: 4, comunicacao: 4, conduta: 5, projeto: 5 });
    } else if (preset === 'mid') {
      setScores({ entrega: 4, tecnica: 4, evolucao: 4, autonomia: 3, comunicacao: 4, conduta: 4, projeto: 4 });
    } else {
      setScores({ entrega: 3, tecnica: 3, evolucao: 3, autonomia: 3, comunicacao: 3, conduta: 4, projeto: 3 });
    }
  };

  return (
    <SlideFrame
      meta={SLIDES_META[10]}
      subtitle="Ligação direta entre o formulário Microsoft Forms (1–5) e a pontuação final de 100 pontos, com simulação ao vivo e ficha de devolução."
    >
      {/* Top Controls */}
      <div className="flex items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-1 p-1 bg-[#E8EEF5] rounded-lg">
          <button
            type="button"
            onClick={() => setMode('atual')}
            className={`px-3 py-1 text-[11.5px] font-semibold rounded transition-colors ${
              mode === 'atual' ? 'bg-[#0B2545] text-white' : 'text-[#2C353D]'
            }`}
          >
            Edição Atual (Chefia/Tutor + Supervisor)
          </button>
          <button
            type="button"
            onClick={() => setMode('futuro')}
            className={`px-3 py-1 text-[11.5px] font-semibold rounded transition-colors ${
              mode === 'futuro' ? 'bg-[#E87722] text-white' : 'text-[#2C353D]'
            }`}
          >
            Edição Futura (c/ Projeto Final 5%)
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11.5px]">
          <span className="text-[#5B6773] font-medium">Simular caso:</span>
          <button type="button" onClick={() => applyPreset('top')} className="px-2.5 py-1 bg-white border border-[#DCE3EC] hover:border-[#166534] rounded font-semibold text-[#166534]">
            Alto Desempenho
          </button>
          <button type="button" onClick={() => applyPreset('mid')} className="px-2.5 py-1 bg-white border border-[#DCE3EC] hover:border-[#00579D] rounded font-semibold text-[#00579D]">
            Elegível (Padrão)
          </button>
          <button type="button" onClick={() => applyPreset('low')} className="px-2.5 py-1 bg-white border border-[#DCE3EC] hover:border-[#B45309] rounded font-semibold text-[#B45309]">
            Em Observação
          </button>
        </div>
      </div>

      {/* Main Split: Interactive Form vs Live Consolidated Output */}
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Interactive Forms Input Table */}
        <div className="col-span-7 bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col">
          <div className="bg-[#0B2545] text-white px-4 py-2 flex justify-between items-center text-[12px]">
            <span className="font-bold">Microsoft Forms (Escala 1 a 5) → Pontos Ponderados</span>
            <span className="text-slate-300 font-mono-num">Fórmula: (Nota ÷ 5) × Peso</span>
          </div>
          <div className="divide-y divide-[#E2E8F0] flex-1 flex flex-col justify-around px-3 py-1">
            {criteriaList.map((c) => {
              const val = scores[c.key];
              const pts = (val / 5) * c.weight;
              return (
                <div key={c.key} className="grid grid-cols-12 items-center gap-2 py-1.5 text-[12px]">
                  <div className="col-span-5">
                    <div className="font-semibold text-[#0B2545] leading-tight">{c.label}</div>
                    <div className="text-[10.5px] text-[#5B6773]">{c.source} · Peso {c.weight}%</div>
                  </div>
                  <div className="col-span-5 flex items-center gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setScores((prev) => ({ ...prev, [c.key]: n }))}
                        className={`w-7 h-7 rounded font-mono-num text-[12px] font-bold transition-colors ${
                          val === n
                            ? 'bg-[#00579D] text-white'
                            : 'bg-[#F1F5F9] text-[#4B5563] hover:bg-[#DCE3EC]'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <div className="col-span-2 text-right font-mono-num font-bold text-[#0B2545]">
                    {pts.toFixed(1)} <span className="text-[10.5px] font-normal text-[#5B6773]">/ {c.weight}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Result & Feedback Card (RH -> Chefia & Trainee) */}
        <div className="col-span-5 flex flex-col gap-3 justify-between">
          <div className={`border rounded-lg p-4 ${band.bg}`}>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#5B6773]">Pontuação Consolidada</div>
                <div className={`font-display font-extrabold text-[36px] leading-none tabular-nums mt-1 ${band.text}`}>
                  {totalPoints.toFixed(1)} <span className="text-[18px] font-semibold">/ 100</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10.5px] text-[#5B6773] uppercase font-semibold">Nota Técnica</div>
                <div className="font-mono-num font-bold text-[18px] text-[#0B2545]">{techPct.toFixed(0)}%</div>
              </div>
            </div>
            <div className={`font-display font-bold text-[15px] mt-2 ${band.text}`}>{band.name}</div>
            <div className="text-[12px] text-[#2C353D] mt-0.5">{band.sub}</div>
          </div>

          {/* Devolução RH */}
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#E87722]">
                Ficha de Devolução Automática (RH → Chefia &amp; Trainee)
              </div>
              <div className="text-[12.5px] text-[#2C353D] mt-2 space-y-1.5 leading-snug">
                <div>
                  <strong>Como o RH entrega:</strong> Após o Forms de 5–7 min, o RHD gera este resumo em PDF/Excel e envia à Chefia e ao Trainee antes da reunião trimestral.
                </div>
                <div>
                  <strong>Foco de melhoria sugerido ao Trainee:</strong>{' '}
                  <span className="text-[#00579D] font-semibold">{weakest.label}</span> (atualmente {scores[weakest.key]}/5). Se subir 1 nível até Julho, ganha +{((1 / 5) * weakest.weight).toFixed(1)} pontos globais.
                </div>
              </div>
            </div>
            <div className="text-[11px] text-[#5B6773] pt-2 border-t border-[#E2E8F0]">
              Escala: 1–2 Abaixo do esperado · 3 Cumpre c/ apoio · 4 Autónomo · 5 Referência
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 12: TEAM BUILDING DE ABRIL, ENCONTRO DE TUTORES E CONFIDENCIALIDADE */
export const Slide12TeamBuilding: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[11]}
      subtitle="Abril de 2027 (6 meses): encontro de alinhamento com tutores em separado e Team Building dos trainees no mesmo dia."
    >
      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Day Structure */}
        <div className="col-span-7 flex flex-col gap-3.5">
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E87722]">Arquitetura de Abril 2027 · Local: Petrangol (a confirmar)</span>
              <span className="font-mono-num text-[11px] font-semibold text-[#00579D]">Após 2.º Formulário (5 Abr)</span>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-3">
                <div className="font-display font-bold text-[14px] text-[#0B2545]">1. Encontro RH &amp; Tutores</div>
                <div className="text-[11px] font-semibold text-[#00579D] mt-0.5">Em momento/dia separado</div>
                <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
                  Análise conjunta dos resultados <strong>agregados</strong> dos formulários de satisfação, pontos críticos por cluster e definição de ações de melhoria antes da Rotação 2.
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-[#DCE3EC] rounded p-3">
                <div className="font-display font-bold text-[14px] text-[#0B2545]">2. Team Building Trainees</div>
                <div className="text-[11px] font-semibold text-[#E87722] mt-0.5">4 horas · 2 datas alternativas</div>
                <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
                  Os 27 trainees reúnem-se para quebrar o isolamento das 9 áreas únicas, partilhar aprendizagens da Rotação 1 e reforçar pertença à Mota-Engil.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4 flex-1 flex flex-col justify-between">
            <div className="font-display font-bold text-[14px] text-[#0B2545] mb-2">4 Dinâmicas Práticas do Team Building</div>
            <div className="grid grid-cols-2 gap-3 text-[12px]">
              <div className="border border-[#E2E8F0] rounded p-2.5">
                <span className="font-mono-num font-bold text-[#E87722] mr-1.5">01</span>
                <strong>Quem é quem:</strong> Apresentações cruzadas entre áreas que nunca trabalharam juntas.
              </div>
              <div className="border border-[#E2E8F0] rounded p-2.5">
                <span className="font-mono-num font-bold text-[#E87722] mr-1.5">02</span>
                <strong>Desafio de equipas mistas:</strong> Problema operacional resolvido em 60 min.
              </div>
              <div className="border border-[#E2E8F0] rounded p-2.5">
                <span className="font-mono-num font-bold text-[#E87722] mr-1.5">03</span>
                <strong>Retrospetiva 6 meses:</strong> O que mantemos, ajustamos e queremos até Outubro.
              </div>
              <div className="border border-[#E2E8F0] rounded p-2.5">
                <span className="font-mono-num font-bold text-[#E87722] mr-1.5">04</span>
                <strong>Convívio e reconhecimento:</strong> Encerramento informal com tutores convidados.
              </div>
            </div>
            <div className="text-[11.5px] text-[#5B6773] pt-2 border-t border-[#E2E8F0] mt-2">
              <strong>Metas:</strong> Participação ≥ 80% · Avaliação do evento ≥ 4/5 · Orçamento a confirmar (Petrangol / instalações da empresa reduz custo).
            </div>
          </div>
        </div>

        {/* Right: Confidentiality Policy */}
        <div className="col-span-5 bg-[#0B2545] text-white rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F39200]">
              Política de Confidencialidade (Aprovação RH/Direção)
            </div>
            <h3 className="font-display font-bold text-[17px] mt-1 mb-3">
              Os tutores devem ver respostas individuais dos seus trainees?
            </h3>

            <div className="bg-white/10 border border-white/15 rounded p-3.5 mb-3">
              <div className="font-bold text-[#F39200] text-[13px]">Recomendação Executiva: NÃO (Confidencial ao RH)</div>
              <p className="text-[12.5px] text-slate-200 mt-1 leading-snug">
                Como o tutor é frequentemente a chefia direta que avalia a continuidade, expor respostas individuais gera <strong>autocensura</strong> e mascara riscos reais.
              </p>
            </div>

            <div className="space-y-2 text-[12.5px] text-slate-200">
              <div>• <strong>O que é partilhado com os tutores:</strong> Tendências agregadas por grupo/cluster e alertas acionáveis tratados pelo RHD (sem identificar o autor).</div>
              <div>• <strong>Quando se justifica partilha direta:</strong> Apenas se houver autorização expressa do trainee ou ocorrência crítica de segurança/conduta.</div>
              <div>• <strong>Regra de elegibilidade ao Team Building:</strong> Controla-se apenas <em>se preencheu</em> o formulário — quem avaliou negativamente participa normalmente.</div>
            </div>
          </div>

          <div className="text-[11.5px] text-[#F39200] font-semibold pt-3 border-t border-white/15">
            Decisão pendente: confirmação formal da política de confidencialidade pelo RH.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 13: INDICADORES CONTROLÁVEIS E MATRIZ DE RISCOS */
export const Slide13IndicatorsRisks: React.FC = () => {
  const risks = [
    { id: 'R1', risco: 'Área recetora sem capacidade', prob: 'Alta', imp: 'Alto', sinal: 'Rotação sem supervisor ou sem trabalho real', med: 'Validação em Janeiro (Excel) e plano B no cluster', dono: 'Chefias' },
    { id: 'R2', risco: 'Buddy sem disponibilidade', prob: 'Alta', imp: 'Médio', sinal: '2 encontros seguidos cancelados', med: 'Rácio 1:1–2, acordo com chefia e troca em 10 dias', dono: 'RHD' },
    { id: 'R3', risco: 'Chefias/tutores sobrecarregados', prob: 'Média', imp: 'Alto', sinal: 'Formulário fora do prazo', med: '3 avaliações de 5–7 min + reunião mensal opcional', dono: 'RHD' },
    { id: 'R4', risco: 'Avaliação subjetiva', prob: 'Média', imp: 'Alto', sinal: 'Notas dispersas sem evidência', med: 'Escala 1–5 ligada ao plano de estágio + Comité', dono: 'RHD' },
    { id: 'R5', risco: 'Expectativa de contratação certa', prob: 'Média', imp: 'Alto', sinal: 'Trainees assumem vaga garantida', med: 'Comunicar regras e não-promessa até 31 Janeiro', dono: 'Direção' },
    { id: 'R6', risco: 'Decisão comunicada tarde', prob: 'Média', imp: 'Alto', sinal: 'Setembro sem 3.º Comité', med: 'Data fixa 30 Setembro e fecho de notas em Julho', dono: 'Direção' },
  ];

  return (
    <SlideFrame
      meta={SLIDES_META[12]}
      subtitle="Indicadores obtidos diretamente dos formulários trimestrais e avaliações — alimentam a matriz de riscos sem pedir dados extra às chefias."
    >
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Indicators Column */}
        <div className="col-span-4 bg-white border border-[#DCE3EC] rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#00579D]">
              Fonte: Formulários &amp; Avaliações
            </div>
            <h3 className="font-display font-bold text-[15px] text-[#0B2545] mt-0.5 mb-2.5">
              Indicadores Auditáveis
            </h3>

            <div className="space-y-1.5 text-[12px]">
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Taxa de resposta aos formulários</span>
                <span className="font-mono-num font-bold text-[#00579D]">≥ 90%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Satisfação global positiva (4x/ano)</span>
                <span className="font-mono-num font-bold text-[#00579D]">≥ 90%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Critérios de avaliação claros</span>
                <span className="font-mono-num font-bold text-[#00579D]">≥ 85%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Avaliações entregues no prazo (3x)</span>
                <span className="font-mono-num font-bold text-[#00579D]">100%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Rotações com 2 entregáveis</span>
                <span className="font-mono-num font-bold text-[#E87722]">27 / 27</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#F1F5F9]">
                <span className="text-[#2C353D]">Evolução trimestral (Jan→Abr→Jul)</span>
                <span className="font-mono-num font-bold text-[#E87722]">Subida</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#2C353D]">Decisão comunicada até 30 Set</span>
                <span className="font-mono-num font-bold text-[#166534]">≤ 10 dias</span>
              </div>
            </div>
          </div>

          <div className="bg-[#EBF3FA] border border-[#C6DCF0] rounded p-2.5 text-[11.5px] text-[#0B2545]">
            <strong>Ligação direta à Matriz de Riscos:</strong> Cada resposta crítica no formulário trimestral sinaliza automaticamente o nível de risco (Estável / Crítico / Muito Crítico) para atuação imediata do RHD.
          </div>
        </div>

        {/* Risks Table */}
        <div className="col-span-8 bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col justify-between">
          <div>
            <div className="bg-[#0B2545] text-white px-4 py-2 flex justify-between items-center text-[12px]">
              <span className="font-bold">Matriz de Riscos Críticos · Alerta via Formulário e Prevenção</span>
              <span className="text-[#F39200] font-semibold">R1, R5 e R6 exigem decisão da Direção</span>
            </div>
            <table className="w-full text-left border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[#F1F5F9] border-b border-[#DCE3EC] text-[10px] uppercase tracking-wider text-[#4B5563]">
                  <th className="py-2 px-2.5">Risco</th>
                  <th className="py-2 px-2">Prob / Imp</th>
                  <th className="py-2 px-2.5">Sinal de Alerta (Forms)</th>
                  <th className="py-2 px-2.5">Medida Preventiva</th>
                  <th className="py-2 px-2.5">Dono</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {risks.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2 px-2.5 font-bold text-[#0B2545]">
                      <span className="font-mono-num text-[#E87722] mr-1">{r.id}</span>
                      {r.risco}
                    </td>
                    <td className="py-2 px-2 font-mono-num text-[11px]">
                      <span className="text-[#B91C1C] font-semibold">{r.prob}</span> / {r.imp}
                    </td>
                    <td className="py-2 px-2.5 text-[#4B5563]">{r.sinal}</td>
                    <td className="py-2 px-2.5 text-[#2C353D]">{r.med}</td>
                    <td className="py-2 px-2.5 font-semibold text-[#00579D]">{r.dono}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#FDF7F2] border-t border-[#F2D5BC] px-4 py-2.5 text-[12px] text-[#0B2545]">
            <strong>Foco CEO:</strong> R1 (capacidade das áreas), R5 (expectativa de contratação em Janeiro) e R6 (aprovação do calendário de 30 Setembro) dependem diretamente do patrocínio da Direção.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 14: IDEIAS PRÓXIMA EDIÇÃO - PLANO TÉCNICO (INTERNA VS EXTERNA + ACORDO PERMANÊNCIA) */
export const Slide14TechPlanFuture: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[13]}
      subtitle="Proposta estruturada como caso de negócio para a próxima edição (2027/2028), avaliando o que pode ser pilotado já internamente em 2027."
    >
      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Table of Technical Families */}
        <div className="col-span-7 bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col">
          <div className="bg-[#0B2545] text-white px-4 py-2 flex justify-between items-center text-[12px]">
            <span className="font-bold">Exemplo do Plano por Família Profissional (12–24h de 15 áreas)</span>
            <span className="text-slate-300">50% no posto c/ Tutor</span>
          </div>
          <table className="w-full text-left border-collapse text-[11.5px] flex-1">
            <thead>
              <tr className="bg-[#F1F5F9] border-b border-[#DCE3EC] text-[10px] uppercase tracking-wider text-[#4B5563]">
                <th className="py-2 px-3">Família</th>
                <th className="py-2 px-3">Formação Recomendada</th>
                <th className="py-2 px-2 text-center">Horas</th>
                <th className="py-2 px-3">Via / Exequibilidade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {TECH_FAMILIES.map((f) => (
                <tr key={f.familia}>
                  <td className="py-1.5 px-3 font-bold text-[#0B2545]">{f.familia}</td>
                  <td className="py-1.5 px-3 text-[#2C353D]">{f.formacao}</td>
                  <td className="py-1.5 px-2 text-center font-mono-num font-semibold text-[#E87722]">{f.horas}h</td>
                  <td className="py-1.5 px-3 font-medium text-[#00579D]">{f.tipo}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3.5 py-2 bg-[#F8FAFC] border-t border-[#DCE3EC] text-[11px] text-[#5B6773]">
            Inclui também Prefal (14h), Novicer (14h), Manutenção (16h), Produção (16h), Topografia (16h) e Mineração (16h).
          </div>
        </div>

        {/* Right: Business Case (Internal vs External + Permanence Agreement) */}
        <div className="col-span-5 flex flex-col gap-3 justify-between">
          <div className="bg-white border border-[#DCE3EC] rounded-lg p-4">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#00579D]">Modelo de Decisão de Investimento</div>
            <h3 className="font-display font-bold text-[15px] text-[#0B2545] mt-0.5 mb-2">
              Levantamento de Necessidades &amp; Impacto Financeiro
            </h3>
            <p className="text-[12px] text-[#4B5563] leading-snug">
              Antes de contratar formação, a próxima edição aplica um <strong>Levantamento de Necessidades (LNF)</strong> validado pelas Direções de Área, medindo lacuna técnica real vs. custo por trainee.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 flex-1">
            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-3.5">
              <div className="flex justify-between items-center">
                <span className="font-display font-bold text-[13.5px] text-[#166534]">Formação Interna (Piloto Já Exequível)</span>
                <span className="font-mono-num text-[10.5px] font-bold text-[#166534]">Custo ~0</span>
              </div>
              <p className="text-[12px] text-[#1E293B] mt-1 leading-snug">
                Ministrada por especialistas da Mota-Engil Angola. Grande vantagem: <strong>participam os trainees e também outros colaboradores da área para refrescamento técnico</strong> — multiplicando o retorno.
              </p>
            </div>

            <div className="bg-[#FDF7F2] border border-[#F2D5BC] rounded-lg p-3.5">
              <div className="flex justify-between items-center">
                <span className="font-display font-bold text-[13.5px] text-[#E87722]">Formação Externa (Próxima Edição + Proteção)</span>
                <span className="font-mono-num text-[10.5px] font-bold text-[#B45309]">Orçamento</span>
              </div>
              <p className="text-[12px] text-[#1E293B] mt-1 leading-snug">
                Envolve custo direto. Exige aprovação financeira prévia e verificação de <strong>Acordo de Permanência</strong> (política da empresa) para garantir que o investimento não se perde após o estágio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 15: PROJETO FINAL, AVALIAÇÃO 360º E PEER NETWORK (EXPLICADO DE FORMA DIDÁTICA) */
export const Slide15FutureIdeas: React.FC = () => {
  return (
    <SlideFrame
      meta={SLIDES_META[14]}
      subtitle="Explicação clara de três conceitos para escalar a próxima edição — e o que é realista testar já em 2027 sem sobrecarregar a operação."
    >
      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
        {/* Card 1: Projeto Final */}
        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E87722]">Conceito 01 · Projeto Final</div>
            <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1">O que é e como se monta</h3>
            <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
              Um trabalho prático (Ago–Out) sobre um problema real da empresa, orientado por um <strong>Patrocinador da Área</strong> e defendido perante a Direção (relatório de 6 pág. + apresentação de 10 min).
            </p>
            <div className="mt-3 space-y-1.5 text-[12px] text-[#2C353D] border-t border-[#E2E8F0] pt-2.5">
              <div><strong>Grupos:</strong> Equipas mistas de 3–4 trainees por cluster (reduz carga dos tutores).</div>
              <div><strong>Critérios:</strong> Impacto operacional (40%), viabilidade/custo (30%), clareza técnica (30%).</div>
              <div><strong>Calendário:</strong> Tema em Julho · Desenvolvimento Ago–Set · Defesa Outubro.</div>
            </div>
          </div>
          <div className="mt-3 bg-[#FFFBEB] border border-[#FDE68A] rounded p-2.5 text-[11.5px] text-[#0B2545]">
            <strong>Exequibilidade:</strong> Não obrigatório nesta edição. Pode ser <strong>piloto voluntário em 2–3 grupos</strong>; completo (5% da nota) em 2027/2028.
          </div>
        </div>

        {/* Card 2: Avaliação 360 */}
        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#00579D]">Conceito 02 · Avaliação 360º</div>
            <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1">O que é e porque evoluir</h3>
            <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
              Em vez de depender apenas da visão de uma pessoa, combina <strong>4 fontes</strong>: Chefia/Tutor, Supervisor de Rotação, Autoavaliação do trainee e feedback estruturado de pares/equipa.
            </p>
            <div className="mt-3 space-y-1.5 text-[12px] text-[#2C353D] border-t border-[#E2E8F0] pt-2.5">
              <div><strong>Vantagem:</strong> Neutraliza enviesamentos individuais e mede colaboração real em obra/escritório.</div>
              <div><strong>Como aplicar sem peso:</strong> Questionário digital de 3 minutos para pares no fecho das rotações.</div>
            </div>
          </div>
          <div className="mt-3 bg-[#EBF3FA] border border-[#C6DCF0] rounded p-2.5 text-[11.5px] text-[#0B2545]">
            <strong>Exequibilidade:</strong> Nesta edição avaliam <strong>Tutor/Chefia + Supervisor de Rotação</strong>. O 360º com pares entra na <strong>próxima edição</strong>.
          </div>
        </div>

        {/* Card 3: Peer Network */}
        <div className="bg-white border border-[#DCE3EC] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#166534]">Conceito 03 · Peer Network</div>
            <h3 className="font-display font-bold text-[17px] text-[#0B2545] mt-1">Troca rápida aos 6 meses</h3>
            <p className="text-[12px] text-[#4B5563] mt-1.5 leading-snug">
              Atualmente os trainees encontram ex-trainees apenas no mês de integração. Um <strong>Peer Network de 20–30 minutos online</strong> aos 6 meses (Maio) cria uma ponte rápida para partilha de desafios reais.
            </p>
            <div className="mt-3 space-y-1.5 text-[12px] text-[#2C353D] border-t border-[#E2E8F0] pt-2.5">
              <div><strong>Formato:</strong> Sessão online curta (20–30 min), sem deslocações de obra nem perda de produtividade.</div>
              <div><strong>Benefício:</strong> Combate o isolamento das 9 áreas com 1 trainee e prepara a Rotação 2.</div>
            </div>
          </div>
          <div className="mt-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded p-2.5 text-[11.5px] text-[#166534]">
            <strong>Exequibilidade: 100% viável JÁ em Maio de 2027!</strong> Custo financeiro zero e zero impacto na agenda das chefias.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 16: PLANO DE ATIVIDADES CONSOLIDADO (DEZ 2026 – OUT 2027) */
export const Slide16ConsolidatedPlan: React.FC = () => {
  const months = ['DEZ', 'JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT'];
  const tracks = [
    { name: 'Consolidação na área de origem', start: 0, span: 2, color: 'bg-[#0B2545]', label: 'Férias Dez · Base Jan' },
    { name: 'Rotação 1 (3 meses · Onda 1 SHEQ)', start: 2, span: 3, color: 'bg-[#00579D]', label: 'Fev – Abr · 2 entregáveis' },
    { name: 'Rotação 2 (3 meses · Onda 2 SHEQ)', start: 5, span: 3, color: 'bg-[#0073C6]', label: 'Mai – Jul · 2 entregáveis' },
    { name: 'Consolidação & Job Shadowing (opcional)', start: 8, span: 2, color: 'bg-[#E87722]', label: 'Ago – Set · Foco vaga-alvo' },
    { name: 'Encerramento & Assinatura de Contrato', start: 10, span: 1, color: 'bg-[#166534]', label: 'Out 27' },
  ];

  const milestones = [
    { name: 'Avaliação Desempenho Forms (3x · 5–7m)', cols: [1, 4, 7], color: 'bg-[#00579D]', text: ['Av.1 (Jan/Fev)', 'Av.2 (Abr)', 'Av.3 (Jul)'] },
    { name: 'Formulários de Satisfação (4x)', cols: [1, 4, 7, 10], color: 'bg-[#E87722]', text: ['5 Jan', '5 Abr', '5 Jul', 'Out'] },
    { name: 'Comités de Talento (3x)', cols: [2, 6, 9], color: 'bg-[#6D28D9]', text: ['1.º Fev', '2.º Jun/Jul', '3.º Set'] },
    { name: 'Encontro Tutores + Team Building', cols: [4], color: 'bg-[#EA580C]', text: ['Abril (Petrangol)'] },
    { name: 'Formações Comportamentais (3x) & Peer Net', cols: [2, 5, 8], color: 'bg-[#0F766E]', text: ['F1 Com.', 'F2 Tempo + Peer', 'F3 Int. Emoc.'] },
    { name: 'Comunicação Individual da Decisão', cols: [9], color: 'bg-[#B91C1C]', text: ['Até 30 Set'] },
  ];

  return (
    <SlideFrame
      meta={SLIDES_META[15]}
      subtitle="Visão integrada de Dezembro de 2026 a Outubro de 2027 com todas as adaptações operacionais, avaliações e datas de decisão."
    >
      <div className="bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex-1 flex flex-col justify-between p-4">
        {/* Header Months */}
        <div className="grid grid-cols-12 gap-2 items-center pb-2 border-b border-[#DCE3EC]">
          <div className="col-span-4 font-display font-bold text-[12px] text-[#0B2545] uppercase tracking-wider">
            Fluxo / Marco do Programa
          </div>
          <div className="col-span-8 grid grid-cols-11 gap-1 text-center">
            {months.map((m, idx) => (
              <div
                key={m}
                className={`py-1 rounded font-mono-num text-[11px] font-bold ${
                  idx === 0 ? 'bg-[#E87722] text-white' : 'bg-[#F1F5F9] text-[#0B2545]'
                }`}
              >
                {m}
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Tracks */}
        <div className="space-y-2 py-2">
          {tracks.map((t) => (
            <div key={t.name} className="grid grid-cols-12 gap-2 items-center text-[11.5px]">
              <div className="col-span-4 font-semibold text-[#132238] truncate">{t.name}</div>
              <div className="col-span-8 grid grid-cols-11 gap-1 items-center">
                {months.map((_, mIdx) => {
                  if (mIdx === t.start) {
                    return (
                      <div
                        key={mIdx}
                        style={{ gridColumn: `span ${t.span} / span ${t.span}` }}
                        className={`${t.color} text-white text-[10.5px] font-semibold px-2.5 py-1 rounded truncate`}
                      >
                        {t.label}
                      </div>
                    );
                  }
                  if (mIdx > t.start && mIdx < t.start + t.span) return null;
                  return <div key={mIdx} className="h-6 bg-[#F8FAFC] rounded" />;
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#DCE3EC] my-1" />

        {/* Point Milestones */}
        <div className="space-y-2 py-1">
          {milestones.map((ms) => (
            <div key={ms.name} className="grid grid-cols-12 gap-2 items-center text-[11.5px]">
              <div className="col-span-4 font-medium text-[#2C353D] truncate">{ms.name}</div>
              <div className="col-span-8 grid grid-cols-11 gap-1 items-center">
                {months.map((_, mIdx) => {
                  const pos = ms.cols.indexOf(mIdx);
                  if (pos !== -1) {
                    return (
                      <div
                        key={mIdx}
                        className={`${ms.color} text-white text-[9.5px] font-bold py-1 px-1 rounded text-center truncate`}
                        title={ms.text[pos]}
                      >
                        {ms.text[pos]}
                      </div>
                    );
                  }
                  return <div key={mIdx} className="h-5 bg-[#F8FAFC] rounded" />;
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Legend */}
        <div className="pt-2.5 border-t border-[#DCE3EC] flex items-center justify-between text-[11px] text-[#5B6773]">
          <span><strong>Nota de cadência:</strong> Reuniões com Tutor recomendadas mensalmente segundo necessidade e obrigatórias trimestralmente; Buddy 20–30 min/mês.</span>
          <span className="font-mono-num font-bold text-[#0B2545]">Fecho: 30 Set (Decisão) → Out (Contratos)</span>
        </div>
      </div>
    </SlideFrame>
  );
};

/* SLIDE 17: PRÓXIMOS 90 DIAS, DECISÕES DO CEO E PONTOS A CONFIRMAR */
export const Slide17FinalDecisions: React.FC = () => {
  return (
    <SlideFrame meta={SLIDES_META[16]}>
      <div className="flex items-center justify-between pb-4 border-b border-white/15">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F39200]">
            17 · Próximos 90 Dias &amp; Fecho Executivo
          </div>
          <h2 className="font-display font-bold text-[26px] text-white mt-0.5">
            O que pedimos hoje ao CEO e o plano até Fevereiro
          </h2>
        </div>
        <MotaEngilLogo variant="dark" />
      </div>

      <div className="grid grid-cols-12 gap-5 my-auto py-3">
        {/* Left: 3 CEO Decisions Today + Jan Executions */}
        <div className="col-span-5 flex flex-col gap-3">
          <div className="bg-[#0F315B] border border-white/15 rounded-lg p-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F39200] mb-2.5">
              Decisões Pedidas Hoje (CEO / Direção)
            </div>
            <div className="space-y-2.5 text-[13px]">
              <div className="flex gap-3">
                <span className="font-mono-num font-bold bg-[#E87722] text-white w-6 h-6 rounded flex items-center justify-center shrink-0">1</span>
                <div>
                  <div className="font-bold text-white">Aprovar arquitetura do programa</div>
                  <div className="text-slate-300 text-[12px]">Rotações em clusters, Buddy e Supervisor de Rotação.</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="font-mono-num font-bold bg-[#E87722] text-white w-6 h-6 rounded flex items-center justify-center shrink-0">2</span>
                <div>
                  <div className="font-bold text-white">Aprovar grelha de 100 pontos e 3 avaliações</div>
                  <div className="text-slate-300 text-[12px]">Microsoft Forms 5–7 min (Jan/Fev, Abr, Jul) e requisitos mínimos.</div>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="font-mono-num font-bold bg-[#E87722] text-white w-6 h-6 rounded flex items-center justify-center shrink-0">3</span>
                <div>
                  <div className="font-bold text-white">Autorizar calendário de decisão até 30 de Setembro</div>
                  <div className="text-slate-300 text-[12px]">Comunicação individual em Setembro e contratos em Outubro.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/15 rounded-lg p-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 mb-2">
              Execução Imediata em Janeiro
            </div>
            <div className="space-y-1.5 text-[12px] text-slate-200">
              <div className="flex justify-between"><span>Validar clusters e modelo Excel</span><span className="font-mono-num text-[#F39200]">Chefias · 15 Jan</span></div>
              <div className="flex justify-between"><span>Nomear buddies e supervisores</span><span className="font-mono-num text-[#F39200]">Chefias/RHD · 22 Jan</span></div>
              <div className="flex justify-between"><span>Comunicar critérios aos trainees</span><span className="font-mono-num text-[#F39200]">RHD · 31 Jan</span></div>
            </div>
          </div>
        </div>

        {/* Middle: Next 90 Days */}
        <div className="col-span-4 bg-white text-[#132238] rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00579D] mb-2">
              Próximos 90 Dias (Dez – Fev)
            </div>
            <div className="space-y-3.5 text-[12.5px]">
              <div className="pb-2.5 border-b border-[#E2E8F0]">
                <div className="font-mono-num font-bold text-[#E87722] text-[12px]">DEZEMBRO 2026</div>
                <p className="text-[#2C353D] mt-0.5 leading-snug">
                  Aprovação da Direção, comunicação às chefias, consolidação da <strong>lista nominal dos tutores (já definidos desde o início do programa)</strong> e envio do modelo Excel de rotações.
                </p>
              </div>
              <div className="pb-2.5 border-b border-[#E2E8F0]">
                <div className="font-mono-num font-bold text-[#00579D] text-[12px]">JANEIRO 2027</div>
                <p className="text-[#2C353D] mt-0.5 leading-snug">
                  1.º Formulário de Satisfação (5 Jan), validação de rotações (15 Jan), nomeação de buddies e supervisores (22 Jan), auditoria de acessos e apresentação dos critérios aos trainees (31 Jan).
                </p>
              </div>
              <div>
                <div className="font-mono-num font-bold text-[#166534] text-[12px]">FEVEREIRO 2027</div>
                <p className="text-[#2C353D] mt-0.5 leading-snug">
                  1.ª Avaliação de desempenho pós-férias, 1.º Comité de Talento, Formação 1 (Comunicação) e arranque oficial da <strong>Rotação 1</strong> (com SHEQ em Onda 1).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 6 Pending Confirmations */}
        <div className="col-span-3 bg-[#0F315B] border border-white/15 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F39200] mb-2.5">
              Informação a Confirmar
            </div>
            <ul className="space-y-2.5 text-[12px] text-slate-200 leading-snug">
              <li>1. Datas oficiais de início e fim por contrato</li>
              <li>2. Previsão de vagas disponíveis para Outubro 2027</li>
              <li>3. Disponibilidade de formadores técnicos internos</li>
              <li>4. Orçamento das formações e Team Building (Petrangol)</li>
              <li>5. Política formal de confidencialidade dos resultados</li>
              <li>6. Lista nominal confirmada de tutores por área</li>
            </ul>
          </div>
          <div className="pt-3 border-t border-white/15 text-[11.5px] text-slate-300">
            RHD &amp; Formação · Mota-Engil Angola
          </div>
        </div>
      </div>

      <div className="bg-[#E87722] text-white rounded-lg px-6 py-3 flex items-center justify-between">
        <span className="font-display font-bold text-[14px]">
          Pedido à Direção: Aprovação das 3 decisões hoje para que Janeiro seja execução disciplinada e não negociação.
        </span>
        <span className="font-mono-num text-[12px] font-bold">17 / 17</span>
      </div>
    </SlideFrame>
  );
};
