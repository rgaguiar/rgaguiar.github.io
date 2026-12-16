// Fonte única das etapas do ciclo de vida (Metodologia).
// Usada na home, nos filtros e nas etiquetas de projetos e materiais.
export const etapas = [
  { slug: 'descoberta', nome: 'Descoberta', desc: 'Problema e requisitos' },
  { slug: 'dados', nome: 'Dados', desc: 'Preparação e qualidade' },
  { slug: 'experimentacao', nome: 'Experimentação', desc: 'Modelos e hipóteses' },
  { slug: 'desenvolvimento', nome: 'Desenvolvimento', desc: 'Código, APIs e agentes' },
  { slug: 'avaliacao', nome: 'Avaliação', desc: 'Testes e métricas' },
  { slug: 'implantacao', nome: 'Implantação', desc: 'Integração e produção' },
  { slug: 'monitoramento', nome: 'Monitoramento', desc: 'Observabilidade' },
  { slug: 'melhoria', nome: 'Melhoria contínua', desc: 'Evolução da solução' },
] as const;

export type EtapaSlug = (typeof etapas)[number]['slug'];

export const etapaPorSlug = Object.fromEntries(
  etapas.map((e, i) => [e.slug, { ...e, n: String(i + 1).padStart(2, '0') }]),
) as Record<EtapaSlug, (typeof etapas)[number] & { n: string }>;

export function contarPorEtapa(itens: { etapas: EtapaSlug[] }[]) {
  const c = Object.fromEntries(etapas.map((e) => [e.slug, 0])) as Record<EtapaSlug, number>;
  for (const it of itens) for (const e of it.etapas) c[e]++;
  return c;
}
