import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contato | Consicred",
  description:
    "Fale com a Consicred por formulário ou WhatsApp. Tire dúvidas sobre simulação, atendimento e produtos de crédito consignado.",
};

export default function ContatoPage() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <p className="eyebrow">Contato</p>
        <h1>Fale com a Consicred.</h1>
        <p>Envie sua mensagem ou chame no WhatsApp para tirar dúvidas sobre simulação e atendimento.</p>
      </section>
      <section className="subpage-section contact-panel">
        <div className="contact-list">
          <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
            WhatsApp: atualizar número
          </a>
          <span>E-mail: atendimento@consicred.com.br</span>
          <span>Horário: segunda a sexta, 9h às 18h</span>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
