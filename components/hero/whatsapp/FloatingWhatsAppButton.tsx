"use client";
import { useEffect } from "react";

const WEBCHAT_HOST = "https://fortlink.sz.chat";
const WEBCHAT_SRC = `${WEBCHAT_HOST}/webchat/v2/webchat.js`;

type Webchat = ((...args: unknown[]) => void) & { q?: unknown[][] };

export default function FloatingWhatsAppButton() {
  useEffect(() => {
    // Evita inserir o script mais de uma vez
    if (document.querySelector(`script[src="${WEBCHAT_SRC}"]`)) return;

    const globalWindow = window as Window & { webchat?: Webchat };

    // Fila de comandos até o script do webchat carregar
    if (!globalWindow.webchat) {
      const queue: Webchat = (...args) => {
        (queue.q = queue.q || []).push(args);
      };
      globalWindow.webchat = queue;
    }

    // Cria e insere a tag script dinamicamente
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = WEBCHAT_SRC;

    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.body.appendChild(script);
    }

    // Configura o widget da Fortlink (Fortics)
    globalWindow.webchat("cid", "69f3713575ef679905fb6367");
    globalWindow.webchat("host", WEBCHAT_HOST);
    globalWindow.webchat("background", "#05de31");
  }, []);

  return null;
}
