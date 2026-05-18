"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "consicred:cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="cookie-banner is-visible" role="dialog" aria-label="Aviso de cookies">
      <div>
        <strong>Usamos cookies</strong>
        <p>
          Utilizamos cookies para melhorar sua experiência, analisar navegação e manter o site
          funcionando corretamente.
        </p>
      </div>
      <div className="cookie-actions">
        <button className="button ghost cookie-reject" type="button" onClick={() => dismiss("rejected")}>
          Rejeitar
        </button>
        <button className="button primary cookie-accept" type="button" onClick={() => dismiss("accepted")}>
          Aceitar cookies
        </button>
      </div>
    </div>
  );
}
