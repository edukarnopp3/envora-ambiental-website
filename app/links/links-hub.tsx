"use client";

import Image from "next/image";
import styles from "./links.module.css";
import { trackWhatsAppClickConversion } from "../google-ads-events";
import { capturePostHogEvent } from "../posthog-analytics";
import { buildWhatsAppHref } from "../whatsapp-attribution";

const WHATSAPP_MESSAGE = "Olá, encontrei a Envora pelo Instagram e gostaria de conversar sobre uma demanda ambiental.";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
  }
}

function recordClick(channel: "whatsapp" | "site" | "email") {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "links_hub_click", channel });
  capturePostHogEvent(channel === "whatsapp" ? "whatsapp_click" : "links_hub_click", { source: "links_instagram", channel });
  if (channel === "whatsapp") trackWhatsAppClickConversion();
}

const links = [
  {
    label: "WhatsApp",
    detail: "Falar com a Envora",
    href: buildWhatsAppHref(WHATSAPP_MESSAGE),
    channel: "whatsapp" as const,
    external: true,
  },
  {
    label: "Site",
    detail: "Conhecer a consultoria",
    href: "/",
    channel: "site" as const,
    external: false,
  },
  {
    label: "E-mail",
    detail: "envoraambiental@gmail.com",
    href: "mailto:envoraambiental@gmail.com?subject=Contato%20pelo%20Instagram",
    channel: "email" as const,
    external: false,
  },
];

export default function LinksHub() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="links-title">
        <header className={styles.header}>
          <Image
            className={styles.logo}
            src="/envora-logo-horizontal.svg"
            alt="Envora Ambiental"
            width={360}
            height={88}
            priority
          />
          <p id="links-title">Consultoria ambiental em Joinville e região.</p>
        </header>

        <nav className={styles.links} aria-label="Canais oficiais da Envora">
          {links.map((link, index) => (
            <a
              className={`${styles.link} ${index === 0 ? styles.primary : ""}`}
              href={link.href}
              key={link.channel}
              onClick={(event) => {
                if (link.channel === "whatsapp") event.currentTarget.href = buildWhatsAppHref(WHATSAPP_MESSAGE, true);
                recordClick(link.channel);
              }}
              rel={link.external ? "noopener noreferrer" : undefined}
              target={link.external ? "_blank" : undefined}
            >
              <span className={styles.number}>0{index + 1}</span>
              <span className={styles.copy}>
                <strong>{link.label}</strong>
                <small>{link.detail}</small>
              </span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>

        <div className={styles.footer}>
          <span>Joinville · Santa Catarina</span>
          <span>Envora Consultoria Ambiental</span>
        </div>
      </section>
    </main>
  );
}
