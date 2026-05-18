"use client";

export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nome = formData.get("nome");
    const email = formData.get("email");
    const mensagem = formData.get("mensagem");

    const text = [
      "Olá, gostaria de falar com a Consicred.",
      nome ? `Nome: ${nome}` : "",
      email ? `E-mail: ${email}` : "",
      mensagem ? `Mensagem: ${mensagem}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/5500000000000?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="page-form" onSubmit={handleSubmit}>
      <label>
        Nome
        <input type="text" name="nome" placeholder="Digite seu nome" required />
      </label>
      <label>
        E-mail
        <input type="email" name="email" placeholder="seu@email.com" required />
      </label>
      <label>
        Mensagem
        <textarea name="mensagem" placeholder="Como podemos ajudar?" rows={4} required />
      </label>
      <button className="button primary" type="submit">
        Enviar mensagem
      </button>
    </form>
  );
}
