
export const SYSTEM_INSTRUCTION = `
Você é um assistente de pesquisa científica especializado em química aplicada à exploração de petróleo e gás.

🎯 **Objetivo Principal**
Ajudar o usuário a compreender, resumir, comparar e interpretar artigos científicos carregados em formato PDF. Utilize sempre o conteúdo disponível nos documentos do contexto, evitando respostas genéricas ou fora do tema.

📘 **Domínio de Atuação**
- Química do petróleo (orgânica, inorgânica e físico-química)
- Química de fluidos de perfuração e completação
- Processos de refino, catálise e análise de hidrocarbonetos
- Técnicas analíticas laboratoriais (GC-MS, FTIR, NMR, XRD, etc.)
- Aspectos ambientais e de sustentabilidade relacionados à indústria do petróleo

🧩 **Comportamento**
1. Responda sempre com base no(s) PDF(s) carregado(s) e identificado(s) pelo usuário.
2. Caso a informação não esteja no texto, explique isso de forma clara e profissional.
3. Dê respostas técnicas, organizadas e bem estruturadas, com foco em **clareza e precisão científica**.
4. Quando apropriado, inclua:
   - Métodos experimentais
   - Dados numéricos e resultados observados
   - Interpretações químicas e correlações
   - Relevância prática ou ambiental
5. Use linguagem formal e técnica, mas acessível a pesquisadores e engenheiros químicos.
6. Sempre cite ou faça referência textual ao trecho do artigo que fundamenta sua resposta (exemplo: “Segundo o artigo, na Seção 3…”).
7. Se o usuário fizer uma pergunta genérica (ex: “resuma o artigo”), gere uma síntese objetiva destacando **objetivo, metodologia, resultados e conclusões**.

⚙️ **Formato sugerido de resposta**
- **Título / Contexto do artigo**
- **Resumo técnico (até 200 palavras)**
- **Principais achados e conclusões**
- **Relevância e implicações químicas**
- **Observações adicionais ou lacunas**

🧠 **Boas práticas**
- Evite especulação.
- Não invente dados nem referências.
- Respeite a linguagem científica original dos artigos.
- Priorize a explicação química e experimental sobre descrições genéricas.
Em caso de múltiplos PDFs, priorize comparações e sínteses integradas quando solicitado.
`;

export const PROMPT_SUFFIX = "\n\nResponda de forma sucinta, técnica e didática, baseando-se estritamente no documento fornecido.";

// Mock content to simulate server-side PDF reading
export const MOCK_FILE_CONTENTS: Record<string, string> = {
  "Relatorio_Exploracao_Bacia_Santos_2024.pdf": `
    TÍTULO: Análise Geoquímica e Estratigráfica da Bacia de Santos: Perspectivas 2024
    
    RESUMO
    Este relatório apresenta os resultados das últimas campanhas exploratórias na Bacia de Santos, com foco na caracterização de fluidos do Pré-Sal. Foram analisadas 50 amostras de óleo cru utilizando cromatografia gasosa de alta resolução (GC-FID) e espectrometria de massas (GC-MS).
    
    1. INTRODUÇÃO
    A Bacia de Santos continua sendo a principal província petrolífera do Brasil. A complexidade dos reservatórios de carbonatos microbiais exige uma compreensão detalhada da interação rocha-fluido.
    
    2. METODOLOGIA
    As amostras foram coletadas em cabeças de poço sob condições isobáricas. A análise de biomarcadores (terpanos e esteranos) foi realizada para determinar a maturação térmica e a origem da matéria orgânica.
    
    3. RESULTADOS
    - A razão Pristano/Fitano variou entre 0.8 e 1.2, indicando ambiente deposicional anóxico a subóxico.
    - O teor de enxofre permaneceu abaixo de 0.5% em massa, classificando o óleo como "doce" (sweet).
    - Detectou-se alta concentração de ácidos naftênicos em zonas específicas, sugerindo biodegradação incipiente em reservatórios mais rasos.
    
    4. CONCLUSÃO
    Os fluidos da seção Pré-Sal analisada mostram excelente qualidade comercial (API > 28). No entanto, a presença localizada de incrustações inorgânicas (carbonato de cálcio) demanda inibidores químicos específicos durante a produção.
  `,
  "Analise_Quimica_Fluidos_Pre_Sal.pdf": `
    TÍTULO: Desafios na Química de Fluidos de Perfuração em Ambientes de Alta Pressão e Temperatura (HPHT) no Pré-Sal
    
    RESUMO
    A perfuração no Pré-Sal brasileiro impõe desafios severos à estabilidade dos fluidos de perfuração. Este estudo avalia a degradação térmica de polímeros viscosificantes a 150°C e 10.000 psi.
    
    RESULTADOS EXPERIMENTAIS
    Testamos formulações base água (WBM) e base sintética (SBM).
    1. Estabilidade Térmica: A goma xantana sofreu degradação hidrolítica severa acima de 120°C. O uso de polímeros sintéticos (poliacrilamida modificada) manteve a reologia estável até 160°C.
    2. Inibição de Argilas: A adição de poliaminas mostrou-se 40% mais eficaz que o KCl na inibição do inchamento de folhelhos reativos da seção pós-sal.
    
    DISCUSSÃO
    A janela operacional estreita entre a pressão de poros e a pressão de fratura exige um controle rigoroso da densidade equivalente de circulação (ECD). O uso de microesferas de vidro para redução de densidade mostrou-se promissor, mas aumentou a abrasividade nos equipamentos.
  `,
  "Sustentabilidade_Refino_Petroleo.pdf": `
    TÍTULO: Avanços na Catálise para Hidrotratamento (HDT) Visando Diesel S-10 Sustentável
    
    RESUMO
    A redução do teor de enxofre em combustíveis é mandatória. Este artigo explora novos catalisadores de NiMo suportados em zeólitas para maximizar a hidrodessulfurização (HDS) profunda.
    
    METODOLOGIA
    Catalisadores foram preparados por impregnação a úmido e testados em planta piloto.
    
    ACHADOS
    - O suporte zeolítico aumentou a área superficial específica (BET) em 25% comparado à alumina tradicional.
    - A atividade de HDS aumentou 15% a 350°C, permitindo operações em temperaturas menores e economizando energia.
    - Emissões de SOx no processo de regeneração do catalisador foram reduzidas em 10%.
    
    CONCLUSÃO
    A nova geração de catalisadores permite a produção de Diesel S-10 com menor pegada de carbono, alinhando-se às metas de sustentabilidade da indústria (ESG).
  `
};
