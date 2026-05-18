"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "consicred:cookie-consent:v3";
const CONSENT_VALUES = ["accepted", "rejected"];

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);
  const [hasChoice, setHasChoice] = useState(false);

  useEffect(() => {
    try {
      if (CONSENT_VALUES.includes(localStorage.getItem(STORAGE_KEY))) {
        setVisible(false);
        setHasChoice(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setHasChoice(true);
    setVisible(false);
  }

  return (
    <>
      {visible ? (
        <div className="cookie-notice" role="dialog" aria-label="Aviso de cookies">
          <div className="cookie-notice-copy">
            <strong className="cookie-notice-title">Usamos cookies</strong>
            <p className="cookie-notice-text">
              Utilizamos cookies para melhorar sua experiência, analisar navegação e manter o site
              funcionando corretamente.
            </p>
          </div>
          <div className="cookie-notice-actions">
            <button className="button ghost cookie-reject" type="button" onClick={() => dismiss("rejected")}>
              Recusar
            </button>
            <button className="button primary cookie-accept" type="button" onClick={() => dismiss("accepted")}>
              Aceitar
            </button>
          </div>
        </div>
      ) : null}
      {hasChoice && !visible ? (
        <button className="cookie-manage" type="button" onClick={() => setVisible(true)}>
          Cookies
        </button>
      ) : null}
    </>
  );
}
