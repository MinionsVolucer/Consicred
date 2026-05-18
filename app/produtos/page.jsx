import Link from "next/link";
import { topics } from "@/lib/content";

const slugs = ["consignado-inss", "servidor-publico", "portabilidade", "refinanciamento"];

export const metadata = {
  title: "Produtos | Consicred",
};

export default function ProdutosPage() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <p className="eyebrow">Produtos</p>
        <h1>Soluções de crédito para cada momento.</h1>
        <p>Conheça as opções de crédito consignado, portabilidade e refinanciamento com acompanhamento da Consicred.</p>
      </section>
      <section className="subpage-section">
        <div className="info-grid">
          {slugs.map((slug) => (
            <Link className="info-card" href={`/${slug}`} key={slug}>
              <h2>{topics[slug].title}</h2>
              <p>{topics[slug].lead}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
