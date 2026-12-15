// Fonte única dos projetos: usada na página inicial (destaques) e em /projetos.
export interface Project {
  name: string;
  desc: string;
  tags: string;
  href?: string;
  status: 'publicado' | 'em construção';
}

export const projects: Project[] = [
  {
    name: 'Supermercado-IA',
    desc: 'Bot de pedidos por chat no Telegram, com LLM, catálogo e carrinho.',
    tags: 'LLM · Agentes · Telegram',
    href: 'https://github.com/rgaguiar/supermercado-ia',
    status: 'publicado',
  },
  {
    name: 'Assistente Virtual da Receita Federal',
    desc: 'Assistente de RAG que responde dúvidas tributárias (IRPF, IRPJ, contribuições sociais, MEI), com LlamaIndex e Gemini.',
    tags: 'LlamaIndex · RAG · Gemini',
    href: 'https://github.com/rgaguiar/llamaindex-rag-agentereact',
    status: 'publicado',
  },
  {
    name: 'Precificação: GLM vs XGBoost',
    desc: 'Frequência e severidade com Tweedie GLM e XGBoost, explicabilidade com SHAP e API em FastAPI.',
    tags: 'Estatística · ML · MLOps',
    status: 'em construção',
  },
  {
    name: 'RAG sobre regulação setorial',
    desc: 'Perguntas e respostas sobre documentos públicos, com avaliação automática no CI.',
    tags: 'RAG · Avals · Gradio',
    status: 'em construção',
  },
  {
    name: 'BI conversacional (Text-to-SQL)',
    desc: 'Linguagem natural sobre dados abertos, com conjunto de avaliação pergunta → SQL.',
    tags: 'DuckDB · LangChain · Evals',
    status: 'em construção',
  },
];
