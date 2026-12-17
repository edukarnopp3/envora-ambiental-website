// Medição de uso do site (PostHog, União Europeia): páginas, cliques e mapa de calor.
// Só carrega depois que a pessoa aceita os cookies opcionais. Sem gravação de tela.
// A biblioteca é servida do próprio site e os eventos passam pelo proxy /ingest (next.config.ts).
// Propriedades de eventos: nunca nome, e-mail ou telefone.

const POSTHOG_KEY = "phc_qdb7TCzMx8uoPKKE4ZwjzPXoeCA4iCtwCuVJLcwu9Sf6";
const POSTHOG_LIBRARY = "/ph/posthog-1.462.0.js";
const CONSENT_KEY = "envora_google_consent";

type PostHogClient = {
  init: (key: string, options: Record<string, unknown>) => void;
  capture: (event: string, properties?: Record<string, unknown>) => void;
  register: (properties: Record<string, unknown>) => void;
  opt_in_capturing: () => void;
  opt_out_capturing: () => void;
};

declare global {
  interface Window {
    posthog?: PostHogClient;
  }
}

let loading = false;
let ready = false;
let queue: Array<[string, Record<string, unknown>]> = [];

function hasConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

type PostHogEvent = { properties?: Record<string, unknown> } | null;

// Os links de WhatsApp levam no endereço o texto que a pessoa escreveu na triagem.
// Endereços de links e valores de campos nunca vão para o PostHog.
function sanitizeEvent(event: PostHogEvent) {
  try {
    const properties = event?.properties;
    if (!properties) return event;
    delete properties.$external_click_url;
    for (const key of ["$referrer", "$initial_referrer", "$session_entry_referrer", "$current_url", "$session_entry_url", "$initial_current_url"]) {
      const value = properties[key];
      if (typeof value === "string" && value.includes("?")) {
        try {
          const url = new URL(value);
          url.search = "";
          url.hash = "";
          properties[key] = url.toString();
        } catch {
          properties[key] = value.split("?")[0];
        }
      }
    }
    const chain = properties.$elements_chain;
    if (typeof chain === "string") {
      properties.$elements_chain = chain
        .replace(/attr__value="[^"]*"/g, "")
        .replace(/attr__href="[^"]*"/g, 'attr__href=""');
    }
    const elements = properties.$elements;
    if (Array.isArray(elements)) {
      elements.forEach((element: Record<string, unknown>) => {
        delete element.attr__href;
        delete element.attr__value;
        delete element.href;
      });
    }
  } catch {
    // Medição é opcional; nunca quebra o site.
  }
  return event;
}

function initialize() {
  const posthog = window.posthog;
  if (!posthog || ready || !hasConsent()) {
    loading = false;
    return;
  }
  posthog.init(POSTHOG_KEY, {
    api_host: `${window.location.origin}/ingest`,
    ui_host: "https://eu.posthog.com",
    person_profiles: "identified_only",
    autocapture: true,
    dom_event_allowlist: ["click", "submit"],
    capture_pageview: "history_change",
    capture_pageleave: true,
    enable_heatmaps: true,
    disable_surveys: true,
    disable_session_recording: true,
    respect_dnt: true,
    secure_cookie: true,
    mask_personal_data_properties: true,
    before_send: sanitizeEvent,
  });
  posthog.register({ site: "envora" });
  ready = true;
  loading = false;
  const pending = queue.splice(0);
  pending.forEach(([name, properties]) => {
    try {
      posthog.capture(name, properties);
    } catch {
      // Ignora falhas de medição.
    }
  });
}

export function startPostHog(): void {
  if (typeof window === "undefined" || !hasConsent()) return;
  if (ready) {
    try {
      window.posthog?.opt_in_capturing();
    } catch {
      // Ignora falhas de medição.
    }
    return;
  }
  if (loading) return;
  loading = true;
  const script = document.createElement("script");
  script.src = POSTHOG_LIBRARY;
  script.async = true;
  script.onload = initialize;
  script.onerror = () => {
    loading = false;
  };
  document.head.appendChild(script);
}

export function stopPostHog(): void {
  if (typeof window === "undefined") return;
  queue = [];
  if (!ready) return;
  try {
    window.posthog?.opt_out_capturing();
    const storageKey = `ph_${POSTHOG_KEY}_posthog`;
    window.localStorage.removeItem(storageKey);
    document.cookie = `${storageKey}=; Max-Age=0; path=/`;
  } catch {
    // Ignora falhas de medição.
  }
}

export function capturePostHogEvent(name: string, properties: Record<string, unknown> = {}): void {
  if (typeof window === "undefined" || !hasConsent()) return;
  const payload = { ...properties, page_path: window.location.pathname };
  try {
    if (ready) window.posthog?.capture(name, payload);
    else if (queue.length < 20) queue.push([name, payload]);
  } catch {
    // Ignora falhas de medição.
  }
}
