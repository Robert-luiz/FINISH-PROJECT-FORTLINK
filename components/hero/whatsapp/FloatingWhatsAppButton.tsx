"use client";
import { useEffect } from "react";

interface FloatingWhatsAppButtonProps {
  onClick?: () => void;
}

const WEBCHAT_HOST = "https://fortlink.sz.chat";
const WEBCHAT_SRC = `${WEBCHAT_HOST}/webchat/v2/webchat.js`;

export default function FloatingWhatsAppButton({}: FloatingWhatsAppButtonProps) {
  useEffect(() => {
    const globalWindow = window as any;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== WEBCHAT_HOST) return;
    };

    window.addEventListener("message", handleMessage, false);

    // Evita inserir o script mais de uma vez
    if (!document.querySelector(`script[src="${WEBCHAT_SRC}"]`)) {
      // Inicializa a fila do webchat caso não exista
      globalWindow.webchat = globalWindow.webchat || function () {
        (globalWindow.webchat.q = globalWindow.webchat.q || []).push(arguments);
      };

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
    }

    // Limpeza ao desmontar o componente
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return null;
}
