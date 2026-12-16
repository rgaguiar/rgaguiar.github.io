// Materiais de ensino. Para adicionar um, inclua um item; "etapas" aceita 1 ou mais.
// status: 'publicado' | 'em construção' (aparecem em "Material gratuito") | 'em breve' (trilhas em preparação).
import type { EtapaSlug } from './etapas';

export interface Material {
  title: string;
  desc: string;
  tags?: string;
  etapas: EtapaSlug[];
  status: 'publicado' | 'em construção' | 'em breve';
  href?: string;
  meta?: string;
}

export const materiais: Material[] = [
  {
    title: 'Ciência de Dados e Machine Learning para Seguros',
    desc: 'Curso em construção, da estatística ao MLOps, com exemplos de precificação, risco e sinistros e dados sintéticos. Fase 1 em andamento: 3 de 19 módulos publicados.',
    tags: 'Estatística · Machine Learning · Seguros',
    etapas: ['dados'],
    status: 'em construção',
    href: 'https://github.com/rgaguiar/Ciencia-de-Dados-para-Seguros',
    meta: 'GitHub',
  },
  { title: 'Fundamentos de ML e estatística', desc: 'Regressão, GLM, validação e métricas.', etapas: ['experimentacao', 'avaliacao'], status: 'em breve' },
  { title: 'LLMs e RAG', desc: 'Embeddings, chunking, recuperação e avaliação.', etapas: ['dados', 'desenvolvimento', 'avaliacao'], status: 'em breve' },
  { title: 'Agentes de IA', desc: 'Ferramentas, orquestração com LangGraph e guardrails.', etapas: ['desenvolvimento'], status: 'em breve' },
  { title: 'Text-to-SQL e BI conversacional', desc: 'Do schema à consulta validada.', etapas: ['desenvolvimento', 'avaliacao'], status: 'em breve' },
  { title: 'MLOps e LLMOps', desc: 'CI/CD, monitoramento, drift e custo.', etapas: ['implantacao', 'monitoramento', 'melhoria'], status: 'em breve' },
];
