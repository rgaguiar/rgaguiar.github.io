// Serviços. "etapas": em quais etapas do ciclo de vida o serviço atua (1 ou mais).
// Escopo ainda em definição: ajuste aqui quando decidir as frentes.
import type { EtapaSlug } from './etapas';

export interface Servico {
  title: string;
  desc: string;
  tags: string;
  etapas: EtapaSlug[];
  status?: 'em definição';
}

export const servicos: Servico[] = [
  {
    title: 'Análise de dados públicos e eleitorais',
    desc: 'Estudos a partir de dados abertos para apoiar decisões estratégicas: mapas de votação, comparativos, indicadores e recomendações práticas.',
    tags: 'Estatística · Dados abertos · Visualização',
    etapas: ['descoberta', 'dados', 'experimentacao'],
    status: 'em definição',
  },
  {
    title: 'Projetos de IA aplicada',
    desc: 'Assistentes com LLMs, RAG e agentes, e modelos de Machine Learning, conduzidos do problema à operação em produção, com avaliação e controle de custo.',
    tags: 'LLMs · RAG · Agentes · MLOps',
    etapas: ['descoberta', 'desenvolvimento', 'avaliacao', 'implantacao', 'monitoramento'],
    status: 'em definição',
  },
  {
    title: 'Modelagem estatística e ML',
    desc: 'Modelos preditivos explicáveis para negócio, como precificação, risco, segmentação e previsão, com validação e documentação.',
    tags: 'GLM · XGBoost · SHAP · Séries temporais',
    etapas: ['dados', 'experimentacao', 'avaliacao'],
    status: 'em definição',
  },
];
