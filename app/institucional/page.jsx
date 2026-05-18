import Link from "next/link";
import { topics } from "@/lib/content";

const slugs = ["sobre-consicred", "atendimento", "parceiros"];

export const metadata = {
  title: "Institucional | Consicred",
};

export default function InstitucionalPage() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <p className="eyebrow">Institucional</p>
        <h1>Atendimento próximo para crédito mais claro.</h1>
        <p>A Consicred conecta pessoas a soluções financeiras com orientação humana, agilidade e transparência.</p>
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
