import Link from "next/link";
import { legalPages } from "@/lib/content";

const slugs = ["politica-privacidade", "termos-uso", "seguranca"];

export const metadata = {
  title: "Legal | Consicred",
};

export default function LegalPage() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <p className="eyebrow">Legal</p>
        <h1>Transparência e segurança nas informações.</h1>
        <p>Esta página reúne orientações legais básicas para uso do site e atendimento da Consicred.</p>
      </section>
      <section className="subpage-section">
        <div className="info-grid">
          {slugs.map((slug) => (
            <Link className="info-card" href={`/${slug}`} key={slug}>
              <h2>{legalPages[slug].title}</h2>
              <p>{legalPages[slug].lead}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
