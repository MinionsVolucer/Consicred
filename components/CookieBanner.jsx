"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "consicred:cookie-consent";
const CONSENT_VERSION = "2026-05-18";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== CONSENT_VERSION) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, CONSENT_VERSION);
    } catch {}
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="cookie-banner is-visible" role="dialog" aria-label="Aviso de cookies">
      <div className="cookie-copy">
        <strong>Usamos cookies</strong>
        <p>
          Utilizamos cookies para melhorar sua experiência, analisar navegação e manter o site
          funcionando corretamente.
        </p>
      </div>
      <div className="cookie-actions">
        <button className="button primary cookie-accept" type="button" onClick={dismiss}>
          Aceitar
        </button>
      </div>
    </div>
  );
}
