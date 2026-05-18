export const metadata = {
  title: "Chat | Consicred",
};

export default function ChatPage() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <p className="eyebrow">Chat</p>
        <h1>Comece seu atendimento online.</h1>
        <p>Use este espaço como entrada para atendimento rápido. O botão abaixo pode ser conectado ao WhatsApp ou a uma ferramenta de chat.</p>
      </section>
      <section className="subpage-section">
        <article className="info-card">
          <h2>Atendimento imediato</h2>
          <p>Para falar com um consultor, atualize o número oficial da Consicred no link abaixo.</p>
          <p>
            <a className="button primary" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
              Abrir WhatsApp
            </a>
          </p>
        </article>
      </section>
    </main>
  );
}
