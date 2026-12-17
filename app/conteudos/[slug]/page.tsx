import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceWhatsAppLink from "../../service-whatsapp-link";
import { SITE_URL } from "../../site-url";
import { contentArticleBySlug, contentArticles } from "../content-data";
import { seoRelatedLinks } from "../../seo-links";

type ContentPageProps = { params: Promise<{ slug: string }> };

const contentTitleOverrides: Record<string, string> = {
  "creditos-de-carbono-como-avaliar": "Créditos de carbono: o que avaliar?",
  "como-renovar-lao-industria": "Renovação de LAO em Joinville: documentos",
  "antes-de-instalar-ampliar-ou-operar": "Antes de instalar ou ampliar: o que conferir?",
  "licenciamento-ambiental-oficina-mecanica-joinville": "Oficina mecânica e licença ambiental em Joinville",
  "transportadora-precisa-licenca-ambiental-joinville": "Licença ambiental para transportadora em Joinville",
};

export function generateStaticParams() {
  return contentArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ContentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = contentArticleBySlug.get(slug);
  if (!article) return {};
  const title = `${contentTitleOverrides[article.slug] ?? article.title} | Envora`;
  return {
    title,
    description: article.description,
    alternates: { canonical: `/conteudos/${article.slug}` },
    openGraph: {
      title,
      description: article.description,
      url: `/conteudos/${article.slug}`,
      type: "article",
      locale: "pt_BR",
      siteName: "Envora",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      images: [{ url: "/og.png", width: 8192, height: 4302, alt: `${article.title} — Envora` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.description,
      images: ["/og.png"],
    },
  };
}

export default async function ContentPage({ params }: ContentPageProps) {
  const { slug } = await params;
  const article = contentArticleBySlug.get(slug);
  if (!article) notFound();

  const existingRelated = article.relatedLinks ?? [];
  const extraRelated = (seoRelatedLinks[`/conteudos/${article.slug}`] ?? [])
    .filter((item) => !existingRelated.some((current) => current.href === item.href))
    .map(({ href, label }) => ({ href, label }));
  const relatedLinks = [...existingRelated, ...extraRelated];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: `${SITE_URL}/conteudos/${article.slug}`,
    author: { "@type": "Person", name: "Eduardo Karnopp", jobTitle: "Engenheiro Ambiental e Sanitarista", worksFor: { "@id": `${SITE_URL}/#business` } },
    publisher: { "@type": "Organization", name: "Envora Consultoria Ambiental", url: SITE_URL },
  };

  return (
    <div className="service-page-shell content-page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="service-topbar">
        <Link className="brand" href="/" aria-label="Envora Ambiental - início"><Image src="/envora-logo-horizontal.svg" alt="Envora Ambiental" width={360} height={88} priority /></Link>
        <nav aria-label="Navegação da página de conteúdo"><Link href="/conteudos">Blog</Link><Link href="/#solucoes">Serviços</Link></nav>
        {!article.notice && <ServiceWhatsAppLink service={article.category} className="button button-small">Falar com especialista</ServiceWhatsAppLink>}
      </header>

      <main>
        <article>
          <header className="content-article-hero">
            <div className="service-breadcrumb"><Link href="/">Início</Link><span>/</span><Link href="/conteudos">Blog</Link><span>/</span><b>{article.category}</b></div>
            <p className="eyebrow">{article.category}</p>
            <h1>{article.title}</h1>
            <p className="content-article-lead">{article.lead}</p>
            {article.notice && <p className="content-article-notice" role="note"><strong>Aviso:</strong> {article.notice}</p>}
            <div className="content-article-meta">
              <span>Publicado em <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${article.publishedAt}T12:00:00Z`))}</time></span>
              {article.updatedAt && <span>Atualizado em <time dateTime={article.updatedAt}>{new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${article.updatedAt}T12:00:00Z`))}</time></span>}
              <span>{article.readingTime} de leitura</span>
            </div>
          </header>

          <div className="content-article-body">
            {article.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.table && (
                  <div className="content-article-table-wrap" role="region" aria-label={`Tabela: ${section.title}`} tabIndex={0}>
                    <table>
                      <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map((row) => <tr key={row.join("|")}>{row.map((cell, index) => <td key={`${index}-${cell}`}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
            {article.conclusion && <section className="content-article-conclusion"><h2>Próximo passo</h2><p>{article.conclusion}</p></section>}
          </div>

          {article.faq && <section className="content-article-faq" aria-labelledby="content-faq-title">
            <p className="section-index">Dúvidas comuns</p>
            <h2 id="content-faq-title">Perguntas frequentes</h2>
            <div>{article.faq.map((item) => <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>)}</div>
          </section>}

          {relatedLinks.length > 0 && <aside className="content-article-related" aria-labelledby="content-related-title">
            <p className="section-index" id="content-related-title">Continue a leitura</p>
            <ul>{relatedLinks.map((item) => <li key={item.href}><Link href={item.href}>{item.label}<span aria-hidden="true">↗</span></Link></li>)}</ul>
          </aside>}

          <aside className="content-article-sources" aria-labelledby="content-sources-title">
            <p className="section-index" id="content-sources-title">Fontes oficiais</p>
            <ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}<span aria-hidden="true">↗</span></a></li>)}</ul>
          </aside>
        </article>

        {article.notice ? (
          <section className="service-final-cta">
            <p className="eyebrow">Serviços da Envora</p>
            <h2>Veja o que a Envora faz em licenciamento e regularização ambiental.</h2>
            <p><Link href="/#solucoes">Ver serviços →</Link></p>
          </section>
        ) : (
          <section className="service-final-cta">
            <p className="eyebrow">Aplicação ao seu caso</p>
            <h2>Você conta o que está acontecendo. A Envora identifica o próximo passo.</h2>
            {article.serviceSlug && <p><Link href={`/servicos/${article.serviceSlug}`}>Conheça o atendimento da Envora para esta demanda →</Link></p>}
            <ServiceWhatsAppLink service={article.category} className="button service-primary">Falar com a Envora <span aria-hidden="true">↗</span></ServiceWhatsAppLink>
          </section>
        )}
      </main>

      <footer className="service-footer">
        <Link className="brand inverted" href="/" aria-label="Envora Ambiental - início"><Image src="/envora-logo-horizontal-dark.svg" alt="Envora Ambiental" width={360} height={88} /></Link>
        <div><strong>Envora Consultoria Ambiental</strong><span>Joinville · Santa Catarina</span><a href="tel:+5547984940063">(47) 98494-0063</a><a href="mailto:envoraambiental@gmail.com">envoraambiental@gmail.com</a></div>
      </footer>
    </div>
  );
}
