import Image from "next/image";
import Link from "next/link";
import SimulationForm from "@/components/SimulationForm";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <Image src="/images/hero-consicred.png" alt="" fill priority sizes="100vw" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Crédito consignado sem complicação</p>
          <h1>Crédito consignado simples e rápido.</h1>
          <p className="hero-copy">
            A Consicred ajuda você a comparar condições, entender sua margem e contratar com
            atendimento próximo do começo ao fim.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#simular">
              Fazer simulação
            </a>
            <a className="button ghost" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="quick-form" id="simular" aria-labelledby="simular-title">
        <div className="trust-strip" aria-label="Destaques da Consicred">
          <span>Atendimento humanizado</span>
          <span>Processo 100% online</span>
          <span>Propostas claras</span>
        </div>
        <div className="section-heading">
          <p className="eyebrow">Simulação gratuita</p>
          <h2 id="simular-title">Simule seu crédito</h2>
        </div>
        <SimulationForm />
      </section>

      <section className="solutions reveal" id="solucoes">
        <div className="section-heading">
          <p className="eyebrow">Soluções</p>
          <h2>Crédito para organizar planos, contas e oportunidades</h2>
        </div>
        <div className="solution-grid">
          {[
            ["%", "Consignado INSS", "Condições pensadas para aposentados e pensionistas, com parcelas descontadas em folha."],
            ["R$", "Servidor público", "Simulação com bancos parceiros para buscar taxas competitivas e prazo adequado ao seu momento."],
            ["↻", "Portabilidade", "Revisamos contratos ativos para avaliar troca de banco, redução de parcela ou liberação de troco."],
            ["+", "Refinanciamento", "Alternativa para reorganizar o contrato atual com acompanhamento claro antes de qualquer decisão."],
          ].map(([icon, title, text]) => (
            <article className="solution-card" key={title}>
              <span className="icon">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="image-feature reveal">
        <div className="image-feature-media">
          <Image src="/images/atendimento-consicred.png" alt="Consultoria Consicred em atendimento presencial" width={720} height={520} />
        </div>
        <div className="image-feature-copy">
          <p className="eyebrow">Atendimento próximo</p>
          <h2>Você entende a proposta antes de tomar qualquer decisão.</h2>
          <p>
            Nada de contratar no escuro. A equipe orienta sobre margem, parcelas, prazo e opções
            disponíveis para o seu perfil.
          </p>
          <a className="button primary" href="#simular">
            Quero orientação
          </a>
        </div>
      </section>

      <section className="feature-band reveal">
        <div>
          <p className="eyebrow">Por que escolher</p>
          <h2>Menos burocracia, mais clareza na hora de contratar</h2>
        </div>
        <div className="feature-list">
          <div><strong>1</strong><p>Análise da margem e das opções disponíveis para o seu perfil.</p></div>
          <div><strong>2</strong><p>Comparação de propostas com explicação simples sobre taxas, prazos e parcelas.</p></div>
          <div><strong>3</strong><p>Acompanhamento até a finalização, com suporte por telefone ou WhatsApp.</p></div>
        </div>
      </section>

      <section className="steps reveal" id="como-funciona">
        <div className="steps-layout">
          <div>
            <div className="section-heading">
              <p className="eyebrow">Como funciona</p>
              <h2>Do contato à liberação em poucos passos</h2>
            </div>
            <ol className="steps-list">
              {[
                ["01", "Você envia seus dados", "Coletamos as informações necessárias para consultar as possibilidades de crédito."],
                ["02", "Analisamos as opções", "Nosso time verifica as condições disponíveis em instituições parceiras."],
                ["03", "Você escolhe com segurança", "Apresentamos a proposta com transparência para você decidir com calma."],
              ].map(([number, title, text]) => (
                <li key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
          <div className="steps-media">
            <Image src="/images/simulacao-digital.png" alt="Simulação digital de crédito no celular" width={720} height={520} />
          </div>
        </div>
      </section>

      <section className="audience reveal">
        <div className="audience-copy">
          <p className="eyebrow">Atendimento</p>
          <h2>Para quem a Consicred pode ajudar</h2>
          <p>Atendemos quem busca crédito com parcela previsível, orientação no processo e rapidez para sair da dúvida.</p>
        </div>
        <div className="audience-tags" aria-label="Públicos atendidos">
          {["Aposentados", "Pensionistas", "Servidores", "Militares", "CLT elegível", "Clientes com contratos ativos"].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section className="faq reveal" id="faq">
        <div className="section-heading">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2>Antes de simular</h2>
        </div>
        <div className="faq-list">
          {[
            ["A simulação tem custo?", "Não. A análise inicial é gratuita e serve para entender quais condições podem estar disponíveis."],
            ["Preciso ir até uma loja?", "O atendimento pode ser feito online, com suporte da equipe para orientar cada etapa."],
            ["A Consicred garante aprovação?", "A aprovação depende de análise cadastral, margem disponível e regras da instituição financeira."],
            ["Posso trocar um contrato antigo?", "Sim. Podemos avaliar portabilidade ou refinanciamento conforme as condições do contrato atual."],
          ].map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <section className="final-cta reveal">
        <p className="eyebrow">Pronto para começar?</p>
        <h2>Simule seu crédito com quem explica tudo sem pressa.</h2>
        <a className="button primary" href="#simular">
          Quero minha simulação
        </a>
      </section>
    </main>
  );
}
