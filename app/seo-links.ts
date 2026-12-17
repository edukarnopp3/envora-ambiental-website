// Ligações internas entre serviços e artigos (auditoria de SEO, 16/12/2026).
// Cada página recebe, no fim, um bloco "Leia também" com 1 a 3 destinos relacionados.
export type SeoLink = { href: string; label: string; text: string };

const link = (href: string, label: string, text: string): SeoLink => ({ href, label, text });

const quantoCusta = link("/conteudos/quanto-custa-licenciamento-industria", "Quanto custa um licenciamento ambiental em Joinville?", "O que muda o valor e como comparar propostas.");
const oficina = link("/conteudos/licenciamento-ambiental-oficina-mecanica-joinville", "Oficina mecânica precisa de licença ambiental?", "Enquadramento de oficina, funilaria e lava-jato em Joinville.");
const autoInfracao = link("/conteudos/recebi-auto-infracao-ambiental", "Recebi um auto de infração ambiental: o que fazer?", "Prazo, evidências e o que conferir antes de responder.");
const oficio = link("/conteudos/oficio-ambiental-o-que-fazer", "Recebi um ofício ambiental: o que preciso fazer?", "Como ler a exigência e organizar a resposta.");
const transportadora = link("/conteudos/transportadora-precisa-licenca-ambiental-joinville", "Transportadora precisa de licença ambiental?", "Resíduos, efluentes e cargas comuns têm regras distintas.");
const antesDeInstalar = link("/conteudos/antes-de-instalar-ampliar-ou-operar", "Antes de instalar, ampliar ou operar: o que conferir?", "Verificação ambiental antes de decidir.");
const comoObterAua = link("/conteudos/como-obter-aua-joinville", "Como obter uma AuA em Joinville?", "Ponto de partida para avaliar a autorização.");
const residuosLimpeza = link("/conteudos/residuos-limpeza-manutencao-empresa", "Como organizar resíduos de limpeza e manutenção?", "Regras que não são iguais para todos os geradores.");
const pgrsQuem = link("/conteudos/pgrs-quem-precisa-como-fazer", "PGRS: quem precisa e o que o plano deve organizar?", "O que levantar e como organizar os resíduos.");
const pgrssConsultorio = link("/conteudos/como-fazer-pgrss-consultorio", "Como fazer PGRSS para um consultório?", "Levantamento inicial a partir dos procedimentos.");
const industriaLaoAua = link("/conteudos/industria-precisa-lao-ou-aua", "Minha indústria precisa de LAO ou AuA?", "Dados da atividade que definem o enquadramento.");
const lapLaiLao = link("/conteudos/lap-lai-lao-entenda-as-etapas", "LAP, LAI e LAO: o que muda em cada etapa?", "O que cada licença autoriza.");
const comoRenovar = link("/conteudos/como-renovar-lao-industria", "Renovação de LAO em Joinville: documentos", "Antecedência, documentos e etapas.");
const licencaVencida = link("/conteudos/licenca-ambiental-vencida-o-que-fazer", "Minha licença ambiental venceu: o que fazer?", "Protocolo, condicionantes e regularização.");
const dancCcaAua = link("/conteudos/licenca-ambiental-ou-autorizacao-ambiental", "DANC, CCA, AuA ou licença: qual se aplica?", "Diferença entre os caminhos.");
const condicionantes = link("/conteudos/o-que-acompanhar-depois-licenca-ambiental", "Condicionantes da LAO: como acompanhar?", "Prazos, responsáveis e evidências.");
const cai = link("/servicos/autorizacao-corte-arvores-isoladas-cai", "Autorização para corte de árvores isoladas (CAI)", "Para árvore isolada, sem supressão de vegetação nativa.");
const pgrssServico = link("/servicos/pgrss", "PGRSS para clínicas, consultórios e laboratórios", "Plano de resíduos de saúde em Joinville.");
const auc = link("/servicos/autorizacao-corte-vegetacao-auc", "Autorização para corte de vegetação (AuC)", "Quando há vegetação nativa envolvida.");

export const seoRelatedLinks: Record<string, SeoLink[]> = {
  "/servicos/licenciamento-ambiental": [quantoCusta, oficina, industriaLaoAua],
  "/servicos/lap-lai-lao": [antesDeInstalar, lapLaiLao, quantoCusta],
  "/servicos/autorizacao-ambiental-aua": [comoObterAua, industriaLaoAua],
  "/servicos/diagnostico-e-enquadramento-ambiental": [antesDeInstalar, oficina, dancCcaAua],
  "/servicos/danc": [dancCcaAua],
  "/servicos/cca": [dancCcaAua],
  "/servicos/auto-de-infracao-ambiental": [autoInfracao, oficio],
  "/servicos/renovacao-e-regularizacao": [comoRenovar, licencaVencida],
  "/servicos/gestao-de-condicionantes": [condicionantes],
  "/servicos/planos-de-gerenciamento-de-residuos": [pgrssServico, residuosLimpeza, pgrsQuem],
  "/servicos/mtr-e-documentacao-de-residuos": [residuosLimpeza],
  "/servicos/pgrss": [pgrssConsultorio, pgrsQuem],
  "/servicos/lac-transporte-produtos-perigosos": [transportadora],
  "/servicos/autorizacao-corte-vegetacao-auc": [cai],
  "/servicos/projeto-recuperacao-area-degradada-prad": [cai, auc],
  "/conteudos/industria-precisa-lao-ou-aua": [quantoCusta, comoObterAua],
  "/conteudos/licenca-ambiental-ou-autorizacao-ambiental": [transportadora, oficina],
  "/conteudos/lap-lai-lao-entenda-as-etapas": [antesDeInstalar],
  "/conteudos/oficio-ambiental-o-que-fazer": [autoInfracao],
  "/conteudos/quanto-custa-licenciamento-industria": [oficina],
  "/conteudos/pgrs-quem-precisa-como-fazer": [residuosLimpeza, pgrssServico],
  "/conteudos/como-fazer-pgrss-consultorio": [pgrssServico],
  "/conteudos/residuos-limpeza-manutencao-empresa": [pgrsQuem],
};
