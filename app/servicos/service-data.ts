import { contactServicePages } from "./contact-service-data";

export type ServiceSource = { label: string; url: string };

export type ServicePageData = {
  slug: string;
  shortTitle: string;
  title: string;
  eyebrow: string;
  description: string;
  intro: string;
  highlights: string[];
  applies: string;
  process: string[];
  deliverable: string;
  boundary: string;
  sources: ServiceSource[];
};

const pmj = (label: string, path: string): ServiceSource => ({ label: `PMJ — ${label}`, url: `https://www.joinville.sc.gov.br/${path}` });
const ima = (label: string, url: string): ServiceSource => ({ label: `IMA/SC — ${label}`, url });

export const servicePages: ServicePageData[] = [
  {
    slug: "auto-de-infracao-ambiental",
    shortTitle: "Auto de infração ambiental",
    title: "Recebeu um auto de infração ambiental?",
    eyebrow: "Análise técnica da ocorrência e dos documentos",
    description: "Análise técnica de auto de infração ambiental em Joinville, com conferência do fato apontado, prazo e documentos ambientais relacionados.",
    intro: "Antes de responder, é preciso separar o fato técnico, o prazo indicado e o que pertence à defesa jurídica.",
    highlights: ["Documento conferido", "Evidências relacionadas", "Limite técnico definido"],
    applies: "O auto registra uma infração apontada pela fiscalização. A manifestação deve considerar o documento recebido, o processo administrativo, os prazos informados e as evidências ambientais relacionadas ao fato.",
    process: [
      "Conferimos órgão emissor, fato descrito, fundamento indicado, prazo e medidas exigidas.",
      "Relacionamos o auto ao histórico do processo, às licenças existentes e aos comprovantes disponíveis.",
      "Organizamos a manifestação técnica ou os subsídios ambientais que serão usados na resposta.",
    ],
    deliverable: "Diagnóstico técnico do auto, relação de evidências e definição objetiva do que precisa ser respondido ou regularizado.",
    boundary: "Defesa, recurso e tese jurídica exigem advogado. A Envora responde pela parte ambiental contratada.",
    sources: [
      pmj("Apresentar defesa de infrações expedidas pela SAMA", "servicos/apresentar-defesa-de-infracoes-expedidas-pela-sama-auto-de-infracao-ambiental-auto-de-multa-e-auto-de-infracao/"),
      pmj("Consultar Processos Administrativos Ambientais", "servicos/consultar-processos-administrativos-ambientais-paas/"),
    ],
  },
  {
    slug: "diagnostico-e-enquadramento-ambiental",
    shortTitle: "Diagnóstico e enquadramento ambiental",
    title: "A obrigação ambiental depende da operação real.",
    eyebrow: "Atividade, porte, localização e situação documental",
    description: "Diagnóstico e enquadramento ambiental em Joinville para identificar a rota aplicável à atividade, ao porte e à localização da empresa.",
    intro: "CNAE é um ponto de partida. Processo produtivo, capacidade, equipamentos, resíduos, efluentes e localização completam a análise.",
    highlights: ["Atividade descrita", "Porte verificado", "Rota provável definida"],
    applies: "Quando a empresa ainda não sabe se precisa de licença, autorização, CCA, DANC ou outra providência ambiental. As listas oficiais classificam atividades e portes; a conclusão depende dos dados efetivos da operação.",
    process: [
      "Levantamos atividade, processo, capacidade, área, equipamentos e aspectos ambientais relevantes.",
      "Conferimos localização, histórico documental e listagens de atividades sujeitas ao licenciamento.",
      "Apontamos a rota provável e os dados que ainda precisam ser confirmados junto ao órgão competente.",
    ],
    deliverable: "Diagnóstico inicial com enquadramento provável, lacunas documentais e próximos passos organizados.",
    boundary: "O diagnóstico não substitui a decisão formal do órgão ambiental e pode exigir documentos ou estudos adicionais.",
    sources: [
      pmj("Serviços de licenciamento ambiental", "assunto/meio-ambiente/licenciamento/"),
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
    ],
  },
  {
    slug: "danc",
    shortTitle: "DANC",
    title: "DANC comprova que a atividade não consta da listagem.",
    eyebrow: "Declaração de Atividade Não Constante",
    description: "Consultoria para requerimento de DANC em Joinville, com conferência da atividade e preparação da documentação do processo.",
    intro: "A DANC é emitida quando a atividade informada não integra a listagem de atividades sujeitas ao licenciamento ambiental.",
    highlights: ["Atividade conferida", "Dados organizados", "Requerimento preparado"],
    applies: "Segundo a Prefeitura de Joinville, a DANC declara que determinada atividade econômica não consta na listagem de atividades potencialmente causadoras de degradação ambiental. O documento também é conhecido como dispensa de licenciamento ambiental e seu requerimento não é obrigatório para o exercício da atividade.",
    process: [
      "Descrevemos a atividade efetivamente realizada, além da localização e da estrutura da operação.",
      "Conferimos a atividade nas listagens aplicáveis e reunimos os documentos exigidos para o requerimento.",
      "Protocolamos o pedido contratado e acompanhamos eventuais solicitações de complementação.",
    ],
    deliverable: "Requerimento de DANC coerente com as informações reais da atividade e acompanhado dos documentos previstos no escopo.",
    boundary: "A declaração não dispensa outras obrigações ambientais, urbanísticas, sanitárias ou profissionais aplicáveis ao estabelecimento.",
    sources: [pmj("Requerer Declaração de Atividade Não Constante", "servicos/requerer-declaracao-de-atividade-nao-constante-danc/")],
  },
  {
    slug: "cca",
    shortTitle: "CCA",
    title: "CCA certifica atividade abaixo do porte de licenciamento.",
    eyebrow: "Certidão de Conformidade Ambiental",
    description: "Consultoria para requerimento de CCA em Joinville, com verificação do porte da atividade e organização da documentação.",
    intro: "A CCA se aplica quando a atividade consta da listagem, mas seu porte permanece abaixo dos limites fixados para o licenciamento.",
    highlights: ["Atividade listada", "Porte calculado", "Processo organizado"],
    applies: "A Prefeitura de Joinville define a CCA como o documento que certifica que o porte de uma atividade está abaixo dos limites de licenciamento ambiental. O requerimento é facultativo, mas pode ser solicitado para demonstrar a situação ambiental da empresa.",
    process: [
      "Confirmamos a atividade e identificamos o parâmetro de porte usado pela listagem aplicável.",
      "Calculamos ou documentamos o porte real e reunimos as informações exigidas para o requerimento.",
      "Protocolamos o pedido contratado e acompanhamos a análise e possíveis complementações.",
    ],
    deliverable: "Requerimento de CCA fundamentado no porte informado e acompanhado da documentação prevista para o processo.",
    boundary: "Se a atividade alcançar o porte mínimo ou apresentar condição específica, poderá ser necessário outro procedimento ambiental.",
    sources: [pmj("Requerer Certidão de Conformidade Ambiental", "servicos/requerer-certidao-de-conformidade-ambiental-cca/")],
  },
  {
    slug: "licenciamento-ambiental",
    shortTitle: "Licenciamento ambiental",
    title: "Licenciamento ambiental começa pelo enquadramento correto.",
    eyebrow: "Atividade, porte, localização e órgão competente",
    description: "Consultoria para licenciamento ambiental em Joinville, com enquadramento da operação, documentação técnica, protocolo e acompanhamento.",
    intro: "A lista de documentos só faz sentido depois de confirmar qual atividade ocorre no local e qual procedimento se aplica.",
    highlights: ["Atividade real", "Modalidade aplicável", "Documentação técnica"],
    applies: "A licença ambiental estabelece condições, restrições e medidas de controle para as fases de projeto, instalação e operação. Conforme o caso, o procedimento pode envolver LAP, LAI, LAO ou Autorização Ambiental.",
    process: [
      "Levantamos processo produtivo, capacidade, áreas, equipamentos, resíduos, efluentes e localização.",
      "Conferimos o enquadramento e identificamos a modalidade e o órgão competente para o caso.",
      "Preparamos os documentos técnicos contratados, protocolamos e acompanhamos as exigências do processo.",
    ],
    deliverable: "Rota de licenciamento definida e processo organizado com as peças técnicas previstas no escopo contratado.",
    boundary: "A emissão da licença e o prazo de análise dependem do órgão ambiental e não podem ser garantidos pela consultoria.",
    sources: [
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
      pmj("Serviços de licenciamento ambiental", "assunto/meio-ambiente/licenciamento/"),
    ],
  },
  {
    slug: "lap-lai-lao",
    shortTitle: "Obtenção de LAP, LAI e LAO",
    title: "Da viabilidade à operação, a Envora conduz cada licença.",
    eyebrow: "LAP · LAI · LAO",
    description: "Consultoria para obtenção de LAP, LAI e LAO em Joinville, com documentação técnica, protocolo e acompanhamento do processo ambiental.",
    intro: "Você informa o que pretende fazer. A Envora identifica a etapa, prepara o processo e acompanha tudo até a decisão do órgão ambiental.",
    highlights: ["Etapa identificada", "Documentação preparada", "Processo acompanhado"],
    applies: "A Prefeitura de Joinville informa que a licença ambiental estabelece condições, restrições e medidas de controle nas fases de projeto, instalação e operação. A sequência aplicável depende da atividade, do porte e das características do empreendimento.",
    process: [
      "Identificamos a fase do empreendimento, a atividade, o porte, a localização e o órgão competente.",
      "Organizamos os requerimentos, estudos, projetos e documentos técnicos previstos para a modalidade contratada.",
      "Protocolamos e acompanhamos o processo, respondendo às solicitações técnicas incluídas no escopo.",
    ],
    deliverable: "Processo de LAP, LAI ou LAO estruturado para a etapa correta, com documentação técnica e acompanhamento definidos no contrato.",
    boundary: "A concessão da licença e o prazo de análise são decisões do órgão ambiental. Uma fase não autoriza automaticamente a execução da fase seguinte.",
    sources: [
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
      pmj("Serviços de licenciamento ambiental", "assunto/meio-ambiente/licenciamento/"),
    ],
  },
  {
    slug: "autorizacao-ambiental-aua",
    shortTitle: "Obtenção de Autorização Ambiental (AuA)",
    title: "A AuA reúne o controle ambiental em um único ato.",
    eyebrow: "Autorização Ambiental para atividades enquadradas",
    description: "Consultoria para obtenção de Autorização Ambiental (AuA) em Joinville, com enquadramento, documentação, protocolo e acompanhamento.",
    intro: "A AuA é utilizada em situações previstas pela regulamentação, quando o controle ambiental ocorre por ato único em vez da sequência LAP, LAI e LAO.",
    highlights: ["Modalidade confirmada", "Documentos organizados", "Protocolo acompanhado"],
    applies: "A carta de serviços da Prefeitura de Joinville prevê a Autorização Ambiental como ato único para atividades enquadradas nessa modalidade. A aplicação depende da listagem vigente, do porte e das condições específicas da operação.",
    process: [
      "Confirmamos atividade, porte, localização, características operacionais e possibilidade de enquadramento em AuA.",
      "Reunimos os documentos administrativos e preparamos as peças técnicas previstas para o caso.",
      "Protocolamos o requerimento contratado e acompanhamos exigências e complementações do processo.",
    ],
    deliverable: "Processo de Autorização Ambiental organizado, com enquadramento e documentação técnica compatíveis com a situação informada.",
    boundary: "A modalidade precisa ser confirmada antes do protocolo; a emissão da AuA depende da análise e da decisão do órgão ambiental.",
    sources: [
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
      pmj("Serviços de licenciamento ambiental", "assunto/meio-ambiente/licenciamento/"),
    ],
  },
  {
    slug: "autorizacao-corte-vegetacao-auc",
    shortTitle: "Autorização para Corte de Vegetação (AuC)",
    title: "A supressão de vegetação começa com autorização.",
    eyebrow: "Levantamento e documentação técnica da AuC",
    description: "Consultoria em Joinville para requerer Autorização para Corte de Vegetação (AuC), com análise do local, documentação técnica e acompanhamento do processo.",
    intro: "Em Joinville, a AuC é o procedimento municipal para requerer a supressão de vegetação nativa em maciços florestais. O enquadramento e os documentos dependem da área e da intervenção proposta.",
    highlights: ["Vegetação caracterizada", "Processo instruído", "Etapas complementares verificadas"],
    applies: "O serviço se aplica a situações em que o projeto prevê supressão de vegetação nativa e exige autorização ambiental. A análise considera localização, área, características da vegetação e finalidade da intervenção.",
    process: [
      "Conferimos a localização, a área e a intervenção pretendida para identificar o procedimento aplicável.",
      "Organizamos o levantamento e os documentos técnicos exigidos para instruir o requerimento.",
      "Acompanhamos as etapas contratadas e verificamos o encaminhamento no Sinaflor previsto após o procedimento municipal.",
    ],
    deliverable: "Enquadramento e documentação técnica organizados para o pedido de AuC, com as etapas do processo definidas conforme o caso.",
    boundary: "A supressão só deve ocorrer após as autorizações e etapas aplicáveis. A emissão da AuC depende da análise do órgão competente.",
    sources: [pmj("Requerer Autorização para Corte de Vegetação (AuC)", "servicos/requerer-autorizacao-para-corte-de-vegetacao-auc/")],
  },
  {
    slug: "projeto-recuperacao-area-degradada-prad",
    shortTitle: "Projeto de Recuperação de Área Degradada (PRAD)",
    title: "Recuperação começa com diagnóstico e projeto técnico.",
    eyebrow: "Projeto de Recuperação de Área Degradada (PRAD)",
    description: "Elaboração de PRAD em Joinville, com diagnóstico da área, definição de medidas de recuperação e documentação para análise do órgão competente.",
    intro: "O PRAD descreve como a área será recuperada e quais medidas, prazos e verificações serão adotados, conforme as condições do local e a exigência que originou a demanda.",
    highlights: ["Área caracterizada", "Medidas de recuperação definidas", "Relatórios previstos organizados"],
    applies: "O PRAD pode ser solicitado em processos relacionados a áreas degradadas ou alteradas. As medidas devem corresponder às condições verificadas no local e às determinações do órgão ambiental.",
    process: [
      "Analisamos o histórico da área, a exigência recebida e os registros já disponíveis.",
      "Caracterizamos as condições do local e definimos medidas técnicas compatíveis com o objetivo de recuperação.",
      "Estruturamos o projeto e os documentos de acompanhamento previstos no procedimento e no escopo contratado.",
    ],
    deliverable: "PRAD estruturado para a área e para a exigência identificada, com medidas e documentação técnica organizadas.",
    boundary: "A aprovação do projeto e a autorização para sua execução cabem ao órgão competente. A implantação e o monitoramento são etapas próprias, incluídas somente quando previstas no escopo.",
    sources: [pmj("Requerer aprovação de Projeto de Recuperação de Área Degradada (PRAD)", "servicos/requerer-aprovacao-de-projeto-de-recuperacao-de-area-degradada-prad/")],
  },
  {
    slug: "autorizacao-corte-arvores-isoladas-cai",
    shortTitle: "Autorização para Corte de Árvores Isoladas (CAI)",
    title: "Árvore isolada também exige autorização.",
    eyebrow: "Caracterização e documentação para CAI",
    description: "Consultoria em Joinville para autorização de corte de árvores isoladas, com avaliação técnica, justificativa e instrução documental conforme o procedimento aplicável.",
    intro: "A Prefeitura de Joinville prevê procedimento próprio para requerer autorização de supressão de árvores isoladas em imóvel particular. A análise depende das características da árvore, da localização e da justificativa apresentada.",
    highlights: ["Árvores caracterizadas", "Justificativa documentada", "Pedido organizado"],
    applies: "O procedimento municipal abrange árvores isoladas nativas ou exóticas em propriedades particulares. Casos associados a risco à vida ou ao patrimônio precisam ser enquadrados conforme as condições verificadas.",
    process: [
      "Levantamos a localização, as características das árvores e a intervenção pretendida.",
      "Organizamos a justificativa e os documentos técnicos e administrativos necessários ao pedido.",
      "Protocolamos e acompanhamos as etapas contratadas, incluindo respostas a complementações técnicas previstas no escopo.",
    ],
    deliverable: "Avaliação e documentação técnica organizadas para o requerimento de autorização de árvores isoladas.",
    boundary: "A autorização depende da análise do órgão e deve ser obtida antes do corte. Em situação de risco iminente de queda, acione a Defesa Civil; a autorização ambiental não substitui o atendimento emergencial.",
    sources: [pmj("Requerer Autorização para Corte de Árvores Isoladas e/ou com risco à vida ou ao patrimônio", "servicos/requerer-autorizacao-para-corte-de-arvores-isoladas-e-ou-com-risco-a-vida-ou-ao-patrimonio/")],
  },
  {
    slug: "renovacao-e-regularizacao",
    shortTitle: "Renovação e regularização",
    title: "Renovar exige comparar a licença com a operação atual.",
    eyebrow: "Licença, condicionantes e alterações da operação",
    description: "Renovação de licença e regularização ambiental em Joinville, com revisão de prazos, condicionantes e mudanças ocorridas na empresa.",
    intro: "Renovar não é apenas reapresentar a licença: a situação atual precisa ser comparada com o que foi autorizado.",
    highlights: ["Prazo verificado", "Condicionantes conferidas", "Operação atualizada"],
    applies: "Quando a licença está próxima do vencimento, quando a documentação não representa mais a atividade ou quando ocorreram mudanças de capacidade, equipamentos, processo ou estrutura. Alterações relevantes podem exigir procedimento próprio.",
    process: [
      "Revisamos a licença, o processo anterior, os prazos e as condicionantes aplicáveis.",
      "Comparamos o que foi autorizado com a operação atual e registramos as alterações relevantes.",
      "Definimos a rota de renovação ou regularização e preparamos as entregas técnicas contratadas.",
    ],
    deliverable: "Mapa de pendências e processo de renovação ou regularização coerente com a situação atual da empresa.",
    boundary: "Mudanças relevantes podem exigir procedimento diferente de uma renovação simples; isso é definido após a conferência documental.",
    sources: [
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
      pmj("Unidade de Análise Técnica de Licenciamento Ambiental", "institucional/sama/uat/"),
    ],
  },
  {
    slug: "gestao-de-condicionantes",
    shortTitle: "Gestão de condicionantes",
    title: "Condicionante precisa de prazo, responsável e evidência.",
    eyebrow: "Controle das obrigações da licença ambiental",
    description: "Gestão de condicionantes ambientais em Joinville, com organização de prazos, responsáveis, documentos e evidências de atendimento.",
    intro: "A licença estabelece condições e medidas de controle que precisam ser acompanhadas durante sua vigência.",
    highlights: ["Obrigações mapeadas", "Prazos controlados", "Evidências organizadas"],
    applies: "Para empresas que possuem licença ou autorização com obrigações periódicas, relatórios, monitoramentos ou comunicações ao órgão ambiental. O controle deve refletir exatamente o texto e a periodicidade de cada documento.",
    process: [
      "Extraímos as condicionantes, os prazos, as frequências e os documentos exigidos na licença.",
      "Definimos responsáveis internos e relacionamos as evidências necessárias para cada obrigação.",
      "Organizamos calendário, registros e entregas técnicas previstas no escopo de acompanhamento.",
    ],
    deliverable: "Matriz de condicionantes com responsáveis, prazos, status e evidências necessárias para demonstrar o atendimento.",
    boundary: "O acompanhamento não substitui análises laboratoriais, projetos ou serviços especializados que não estejam incluídos no contrato.",
    sources: [
      pmj("Licença para atividades industriais e diversas", "servicos/requerer-licenca-ambiental-para-atividades-industriais-e-atividades-diversas/"),
      pmj("Unidade de Análise Técnica de Licenciamento Ambiental", "institucional/sama/uat/"),
    ],
  },
  {
    slug: "planos-de-gerenciamento-de-residuos",
    shortTitle: "Planos de gerenciamento de resíduos",
    title: "Seu plano de resíduos precisa funcionar na operação — e resistir à conferência.",
    eyebrow: "PGRS, PGRSS e PGRCC",
    description: "Elaboração, revisão e atualização de PGRS, PGRSS e PGRCC em Joinville, com diagnóstico da geração, definição de rotinas e documentação de destinação.",
    intro: "Identificamos qual plano se aplica, levantamos a rotina real e organizamos a documentação técnica para você seguir com segurança.",
    highlights: ["Plano aplicável definido", "Rotina operacional mapeada", "Documentação organizada"],
    applies: "PGRS atende operações que geram resíduos sólidos; PGRSS, serviços de saúde; e PGRCC, obras e resíduos da construção civil. O tipo de plano e o conteúdo necessário dependem da atividade, dos resíduos gerados e das exigências aplicáveis ao caso.",
    process: [
      "Identificamos a atividade, as fontes geradoras, os resíduos, os volumes e o fluxo que ocorre na operação ou na obra.",
      "Conferimos segregação, acondicionamento, armazenamento, coleta, transporte, destinação e os comprovantes disponíveis.",
      "Elaboramos ou revisamos o plano aplicável, com responsabilidades, procedimentos e registros compatíveis com o escopo contratado.",
    ],
    deliverable: "PGRS, PGRSS ou PGRCC estruturado para a realidade informada, com rotinas e documentação necessárias para a gestão dos resíduos.",
    boundary: "A implantação diária, o treinamento de equipe, a contratação de transportadores e a guarda dos comprovantes são etapas próprias, salvo previsão expressa no escopo.",
    sources: [
      ima("Portaria nº 009/2026 do Sistema MTR", "https://consultas.ima.sc.gov.br/portarias/visualizar/4202"),
      pmj("Elaborar Plano de Gerenciamento de Resíduos de Serviços de Saúde", "servicos/elaborar-plano-de-gerenciamento-de-residuos-de-servicos-de-saude/"),
      pmj("Como descartar resíduos", "servicos/como-descartar-residuos/"),
    ],
  },
  {
    slug: "pgrss",
    shortTitle: "PGRSS",
    title: "O PGRSS precisa refletir a rotina real do estabelecimento.",
    eyebrow: "Plano de Gerenciamento de Resíduos de Serviços de Saúde",
    description: "PGRSS para clínicas, consultórios, veterinárias e laboratórios em Joinville: levantamento da rotina, elaboração ou revisão do plano e orientação de implantação.",
    intro: "O PGRSS organiza o que o estabelecimento gera de resíduo e o caminho de cada um, da separação à destinação. O plano parte dos procedimentos realizados, não de um modelo genérico.",
    highlights: ["Rotina levantada", "Resíduos e fluxos descritos", "Plano elaborado ou revisado"],
    applies: "A RDC Anvisa nº 222/2018 trata das etapas de manejo: segregação, acondicionamento, armazenamento, coleta e destinação. Clínicas, consultórios, veterinárias e laboratórios precisam avaliar o plano aplicável; as exigências de apresentação dependem da atividade e do tipo de estabelecimento, e devem ser confirmadas com a Vigilância Sanitária.",
    process: [
      "Levantamos os procedimentos realizados, a equipe, os pontos de geração, os recipientes, os locais de armazenamento e os prestadores envolvidos.",
      "Conferimos segregação, acondicionamento, armazenamento, coleta, destinação e os comprovantes disponíveis, incluindo planos anteriores.",
      "Elaboramos ou revisamos o PGRSS, com responsabilidades, procedimentos e registros compatíveis com o escopo contratado.",
    ],
    deliverable: "PGRSS estruturado para a rotina do estabelecimento, com fluxos de resíduos, responsabilidades e registros necessários para a gestão.",
    boundary: "Coleta, transporte e destinação têm contratação própria, salvo previsão expressa no escopo. A exigência de apresentação do plano deve ser confirmada com a Vigilância Sanitária.",
    sources: [
      pmj("Elaborar Plano de Gerenciamento de Resíduos de Serviços de Saúde", "servicos/elaborar-plano-de-gerenciamento-de-residuos-de-servicos-de-saude/"),
      { label: "Vigilância Sanitária de SC — PGRSS", url: "https://vigilanciasanitaria.saude.sc.gov.br/index.php/servicos/profissionais-ses/saude-ambiental/pgrss.html" },
    ],
  },
  {
    slug: "mtr-e-documentacao-de-residuos",
    shortTitle: "MTR e documentação de resíduos",
    title: "O transporte termina; a rastreabilidade precisa permanecer.",
    eyebrow: "MTR, DMR, CDF e comprovantes de destinação",
    description: "Organização de MTR, DMR, CDF e documentação de resíduos em Santa Catarina para controle de geração, transporte e destinação.",
    intro: "Cada documento cumpre uma função: acompanhar a carga, declarar movimentações ou certificar a destinação final.",
    highlights: ["Manifestos conferidos", "Destinos rastreados", "Declarações organizadas"],
    applies: "A Portaria IMA nº 009/2026 define o MTR como documento de controle de expedição e transporte emitido pelo gerador. Também disciplina DMR e CDF; o MTR ou relatório de recebimento não substitui o certificado emitido pelo destinador.",
    process: [
      "Conferimos cadastro, perfis, resíduos, transportadores e destinos utilizados pela empresa.",
      "Organizamos a emissão e o controle dos MTRs conforme as movimentações informadas.",
      "Verificamos recebimentos, CDFs e declarações periódicas aplicáveis ao perfil da operação.",
    ],
    deliverable: "Rotina documental de resíduos estruturada, com pendências identificadas e registros organizados para rastreabilidade.",
    boundary: "O gerador continua responsável pelas informações declaradas; o CDF só pode ser emitido pelo destinador que realizou a destinação.",
    sources: [
      ima("Portaria nº 009/2026 do Sistema MTR", "https://consultas.ima.sc.gov.br/portarias/visualizar/4202"),
      pmj("Transporte de resíduos de construção civil e MTR", "servicos/registrar-empresa-de-transporte-de-residuos-de-construcao-civil/"),
    ],
  },
  {
    slug: "laudo-e-controle-acustico",
    shortTitle: "Laudo e controle acústico",
    title: "Controle acústico começa pela fonte e pelo limite aplicável.",
    eyebrow: "Ruído de empreendimentos em Joinville",
    description: "Avaliação, laudo e controle acústico em Joinville para empreendimentos sujeitos a limites de emissão de ruído e exigências ambientais.",
    intro: "A análise considera atividade, fontes sonoras, horários, entorno e limites definidos para o local.",
    highlights: ["Fontes identificadas", "Critério aplicável", "Medidas orientadas"],
    applies: "A Prefeitura define a Declaração de Controle Acústico como o documento que certifica o atendimento aos limites máximos de ruído permitidos para empreendimentos no município. A poluição sonora também abrange sons, ruídos e vibrações de atividades que causem desconforto ou excedam limites.",
    process: [
      "Levantamos atividade, equipamentos, horários, receptores próximos e histórico de exigências ou reclamações.",
      "Definimos a necessidade de medição, laudo, projeto ou declaração conforme o caso e a norma aplicável.",
      "Organizamos a documentação técnica contratada e orientamos as medidas de controle identificadas.",
    ],
    deliverable: "Diagnóstico acústico e documentação técnica definida para a situação, com medidas de controle quando aplicáveis.",
    boundary: "Medições e laudos dependem de condições representativas de operação e de equipamentos e procedimentos adequados à norma técnica.",
    sources: [
      pmj("Declaração de Controle Acústico para Empreendimentos", "servicos/requerer-declaracao-de-controle-acustico-para-empreendimentos/"),
      pmj("Resoluções do COMDEMA", "publicacoes/resolucoes-conselho-municipal-do-meio-ambiente-comdema/"),
      pmj("Denunciar poluição sonora", "servicos/denunciar-poluicao-sonora/"),
    ],
  },
  ...contactServicePages,
];

export const servicePageBySlug = new Map(servicePages.map((service) => [service.slug, service]));

export const serviceInputsBySlug: Record<string, string[]> = {
  "auto-de-infracao-ambiental": [
    "Auto recebido, prazo indicado e número do processo administrativo, se houver.",
    "Licenças, autorizações, certidões e comunicações relacionadas ao fato apontado.",
    "Fotografias, relatórios, comprovantes e demais evidências disponíveis.",
  ],
  "diagnostico-e-enquadramento-ambiental": [
    "Descrição da atividade efetivamente realizada e do processo de operação.",
    "Endereço, área, capacidade, equipamentos e estrutura utilizada.",
    "Licenças, certidões, protocolos e documentos ambientais existentes, se houver.",
  ],
  danc: [
    "Descrição objetiva da atividade realizada no endereço.",
    "Dados do responsável, do estabelecimento e da localização.",
    "Documentos cadastrais e informações operacionais solicitadas no procedimento aplicável.",
  ],
  cca: [
    "Atividade realizada e parâmetro usado para determinar o porte.",
    "Capacidade, área ou quantidade efetiva relacionada ao enquadramento.",
    "Dados cadastrais, localização e documentos existentes da atividade.",
  ],
  "licenciamento-ambiental": [
    "Atividade, processo produtivo, capacidade e fase atual do empreendimento.",
    "Endereço, áreas, equipamentos, resíduos, efluentes e controles existentes.",
    "Licenças anteriores, projetos, plantas e protocolos disponíveis, se houver.",
  ],
  "lap-lai-lao": [
    "Fase do empreendimento: planejamento, instalação ou operação.",
    "Atividade, porte, localização, projetos e características da estrutura.",
    "Licenças anteriores e documentos do processo ambiental, quando existentes.",
  ],
  "autorizacao-ambiental-aua": [
    "Atividade, porte, localização e condição atual da operação.",
    "Descrição do processo, equipamentos e aspectos ambientais relevantes.",
    "Documentos cadastrais, plantas e registros ambientais já disponíveis.",
  ],
  "autorizacao-corte-vegetacao-auc": [
    "Localização e identificação do imóvel e da área de intervenção pretendida.",
    "Plantas, levantamentos, registros fotográficos e estudos existentes sobre a vegetação.",
    "Descrição do projeto, da finalidade da intervenção e dos documentos já emitidos pelo órgão, se houver.",
  ],
  "projeto-recuperacao-area-degradada-prad": [
    "Localização e histórico da área, incluindo exigências ou notificações recebidas.",
    "Registros atuais do local, fotografias, levantamentos e estudos anteriores disponíveis.",
    "Objetivo de recuperação, intervenções realizadas e documentos do processo ambiental.",
  ],
  "autorizacao-corte-arvores-isoladas-cai": [
    "Endereço e identificação do imóvel e das árvores avaliadas.",
    "Fotografias e informações disponíveis sobre quantidade, espécie, dimensões e condição das árvores.",
    "Justificativa para a intervenção e documentos ou comunicações anteriores do órgão, se houver.",
  ],
  "renovacao-e-regularizacao": [
    "Licença ou autorização vigente, processo anterior e data de validade.",
    "Comprovantes de atendimento das condicionantes e comunicações do órgão.",
    "Alterações de atividade, capacidade, equipamentos, processo ou estrutura.",
  ],
  "gestao-de-condicionantes": [
    "Licença ou autorização completa e documentos vinculados ao processo.",
    "Relatórios, protocolos e evidências já produzidas para cada obrigação.",
    "Responsáveis internos, periodicidades e calendário de entregas existente.",
  ],
  "planos-de-gerenciamento-de-residuos": [
    "Atividade, setores ou obra que geram resíduos e situação atual da operação.",
    "Tipos, quantidades estimadas, acondicionamento, armazenamento e coleta praticados.",
    "Transportadores, destinadores, contratos, MTRs, CDFs e comprovantes disponíveis, quando houver.",
  ],
  pgrss: [
    "Tipo de estabelecimento, procedimentos realizados, equipe e estágio (em abertura ou em operação).",
    "Resíduos gerados, recipientes, local de armazenamento, coleta e prestadores contratados.",
    "PGRSS anterior, contratos e comprovantes de coleta e destinação, quando houver.",
  ],
  "mtr-e-documentacao-de-residuos": [
    "Cadastro e perfil utilizado no Sistema MTR do IMA.",
    "Relação de resíduos, transportadores e destinadores utilizados.",
    "MTRs, relatórios de recebimento, DMRs e CDFs do período analisado.",
  ],
  "laudo-e-controle-acustico": [
    "Atividade, equipamentos, fontes sonoras e horários de funcionamento.",
    "Endereço, características do entorno e receptores sensíveis próximos.",
    "Exigências, reclamações, medições ou documentos acústicos existentes.",
  ],
};

export const relatedServiceSlugs: Record<string, string[]> = {
  "auto-de-infracao-ambiental": ["diagnostico-e-enquadramento-ambiental", "renovacao-e-regularizacao", "licenciamento-ambiental"],
  "diagnostico-e-enquadramento-ambiental": ["danc", "cca", "licenciamento-ambiental"],
  danc: ["diagnostico-e-enquadramento-ambiental", "cca", "licenciamento-ambiental"],
  cca: ["diagnostico-e-enquadramento-ambiental", "danc", "licenciamento-ambiental"],
  "licenciamento-ambiental": ["lap-lai-lao", "autorizacao-ambiental-aua", "renovacao-e-regularizacao"],
  "lap-lai-lao": ["licenciamento-ambiental", "autorizacao-ambiental-aua", "gestao-de-condicionantes"],
  "autorizacao-ambiental-aua": ["licenciamento-ambiental", "lap-lai-lao", "renovacao-e-regularizacao"],
  "autorizacao-corte-vegetacao-auc": ["autorizacao-corte-arvores-isoladas-cai", "projeto-recuperacao-area-degradada-prad", "diagnostico-e-enquadramento-ambiental"],
  "projeto-recuperacao-area-degradada-prad": ["autorizacao-corte-vegetacao-auc", "autorizacao-corte-arvores-isoladas-cai", "diagnostico-e-enquadramento-ambiental"],
  "autorizacao-corte-arvores-isoladas-cai": ["autorizacao-corte-vegetacao-auc", "projeto-recuperacao-area-degradada-prad", "diagnostico-e-enquadramento-ambiental"],
  "renovacao-e-regularizacao": ["licenciamento-ambiental", "gestao-de-condicionantes", "diagnostico-e-enquadramento-ambiental"],
  "gestao-de-condicionantes": ["renovacao-e-regularizacao", "licenciamento-ambiental", "mtr-e-documentacao-de-residuos"],
  "planos-de-gerenciamento-de-residuos": ["pgrss", "mtr-e-documentacao-de-residuos", "licenciamento-ambiental"],
  pgrss: ["planos-de-gerenciamento-de-residuos", "mtr-e-documentacao-de-residuos", "licenciamento-ambiental"],
  "mtr-e-documentacao-de-residuos": ["planos-de-gerenciamento-de-residuos", "licenciamento-ambiental", "gestao-de-condicionantes"],
  "laudo-e-controle-acustico": ["licenciamento-ambiental", "diagnostico-e-enquadramento-ambiental", "renovacao-e-regularizacao"],
};
