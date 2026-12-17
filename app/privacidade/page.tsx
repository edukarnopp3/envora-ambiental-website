import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Envora Ambiental",
  description: "Política de privacidade e uso de dados da Envora Consultoria Ambiental.",
  alternates: { canonical: "/privacidade" },
  openGraph: {
    title: "Política de Privacidade | Envora Ambiental",
    description: "Política de privacidade e uso de dados da Envora Consultoria Ambiental.",
    url: "/privacidade",
    type: "website",
    locale: "pt_BR",
    siteName: "Envora",
    images: [{ url: "/og.png", width: 8192, height: 4302, alt: "Envora Ambiental" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidade | Envora Ambiental",
    description: "Política de privacidade e uso de dados da Envora Consultoria Ambiental.",
    images: ["/og.png"],
  },
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <header>
        <Link href="/" aria-label="Voltar ao site da Envora"><img src="/envora-logo-horizontal.svg" alt="Envora Ambiental" /></Link>
        <Link href="/">Voltar ao site</Link>
      </header>
      <article>
        <p className="eyebrow">Privacidade e dados</p>
        <h1>Política de Privacidade</h1>
        <p className="privacy-updated">Última atualização: 17 de dezembro de 2026.</p>

        <h2>1. Quem trata os dados</h2>
        <p>A Envora Consultoria Ambiental, representada por Eduardo Karnopp, é responsável pelo tratamento dos dados descritos nesta política. Solicitações relacionadas à privacidade podem ser enviadas para <a href="mailto:envoraambiental@gmail.com">envoraambiental@gmail.com</a>.</p>

        <h2>2. Dados informados pelo usuário</h2>
        <p>Podemos tratar nome, telefone, e-mail, empresa ou atividade, cidade e as informações que você decidir compartilhar durante a triagem. No site, a triagem prepara uma mensagem e abre o WhatsApp; o site não mantém uma base própria com o conteúdo preenchido nesse fluxo. Se você enviar um formulário de lead exibido pelo Google Ads, os dados solicitados no formulário são coletados pelo Google e disponibilizados à Envora para responder ao contato. O aviso apresentado pelo Google no próprio formulário também informa como os dados são tratados nesse serviço.</p>

        <h2>3. Finalidades</h2>
        <p>Os dados são utilizados para responder ao contato, compreender a demanda, realizar a triagem inicial, elaborar proposta quando solicitada, executar serviços contratados e cumprir obrigações aplicáveis.</p>

        <h2>4. Cookies e medição</h2>
        <p>O site utiliza o Google Tag com o armazenamento de publicidade, análise e personalização negado por padrão. Se você aceitar, essas permissões são atualizadas para permitir a medição de visitas e interações no site. Com essa aceitação, quando houver o identificador de clique GCLID em uma visita originada de anúncio, o site poderá guardá-lo no armazenamento local do navegador por até 90 dias. Se você iniciar uma conversa pelo WhatsApp, esse identificador será incluído no texto pré-preenchido como código de referência; a mensagem só será enviada se você confirmar o envio no WhatsApp. A Envora poderá usar o código recebido para registrar no Google Ads apenas o identificador, a etapa da conversa (recebida ou qualificada) e a data/hora, sem nome, telefone ou e-mail nessa importação. O envio de um formulário de lead no Google Ads é registrado pelo próprio Google como uma conversão de formulário. Se você recusar os cookies do site, o armazenamento permanece negado e o identificador não é incluído. A escolha fica salva no seu navegador e pode ser apagada ao remover os dados locais do site.</p>
        <p>Com a sua aceitação, o site também carrega o PostHog, ferramenta de análise hospedada na União Europeia, para registrar páginas visitadas, endereço e origem da visita, cliques, posição dos cliques no mapa de calor, tipo de dispositivo e localização aproximada derivada do IP. O PostHog guarda um identificador aleatório no navegador. Não há gravação de tela, e o conteúdo de campos digitados, inclusive o texto da triagem levado ao WhatsApp, e os endereços dos links não são enviados. Os eventos passam por um endereço do próprio site antes de chegar ao PostHog, e a Envora não envia nome, telefone ou e-mail para essa ferramenta. A base legal é o seu consentimento. Se você recusar, o PostHog não é carregado. Você pode mudar a escolha a qualquer momento em “Preferências de cookies”, no rodapé do site ou aqui: <button type="button" className="cookie-preferences-link" data-cookie-preferences="">Preferências de cookies</button>. Ao retirar o consentimento, a coleta é interrompida e o identificador do PostHog é apagado do navegador.</p>
        <p>Independentemente da sua escolha, a Vercel Web Analytics conta visitas de forma agregada, sem cookies e sem identificar quem visita.</p>

        <h2>5. Serviços de terceiros</h2>
        <p>Ao utilizar WhatsApp, e-mail, Google Ads ou outros serviços externos, o tratamento também segue as políticas desses fornecedores. Os dados enviados em formulários de lead do Google Ads são gerenciados pelo Google e disponibilizados à Envora para atendimento; o Google informa que mantém os leads por até 60 dias. A hospedagem do site é realizada pela Vercel, que também faz a contagem agregada de visitas. A análise de uso com consentimento é realizada pelo PostHog, empresa dos Estados Unidos que hospeda esses dados na União Europeia. Esses fornecedores podem operar infraestrutura fora do Brasil.</p>

        <h2>6. Compartilhamento e conservação</h2>
        <p>A Envora não comercializa dados pessoais. As informações podem ser compartilhadas com fornecedores necessários ao atendimento ou quando houver obrigação legal. Os dados são mantidos somente pelo período necessário às finalidades informadas, à prestação do serviço e ao cumprimento de obrigações aplicáveis.</p>

        <h2>7. Direitos do titular</h2>
        <p>Você pode solicitar informações, correção, atualização ou eliminação de dados, conforme os limites e requisitos aplicáveis. Para isso, entre em contato pelo e-mail indicado nesta política.</p>

        <h2>8. Alterações</h2>
        <p>Esta política pode ser atualizada para refletir mudanças no site, nos serviços ou nas ferramentas utilizadas. A versão vigente permanecerá disponível nesta página.</p>
      </article>
    </main>
  );
}
