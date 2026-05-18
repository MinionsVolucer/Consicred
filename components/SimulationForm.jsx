"use client";

export default function SimulationForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Olá, quero simular crédito com a Consicred.",
      formData.get("nome") ? `Nome: ${formData.get("nome")}` : "",
      formData.get("telefone") ? `Telefone: ${formData.get("telefone")}` : "",
      formData.get("perfil") ? `Perfil: ${formData.get("perfil")}` : "",
      formData.get("valor") ? `Valor desejado: ${formData.get("valor")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/5500000000000?text=${encodeURIComponent(message)}`, "_blank");
  }

  return (
    <form className="simulation-form" onSubmit={handleSubmit}>
      <label>
        Nome completo
        <input type="text" name="nome" placeholder="Digite seu nome" required />
      </label>
      <label>
        Telefone
        <input type="tel" name="telefone" placeholder="(00) 00000-0000" required />
      </label>
      <label>
        Perfil
        <select name="perfil" required defaultValue="">
          <option value="">Selecione</option>
          <option>Aposentado ou pensionista INSS</option>
          <option>Servidor público</option>
          <option>Trabalhador CLT</option>
          <option>Militar</option>
        </select>
      </label>
      <label>
        Valor desejado
        <input type="text" name="valor" placeholder="R$ 0,00" />
      </label>
      <button className="button primary form-button" type="submit">
        Solicitar contato
      </button>
    </form>
  );
}
