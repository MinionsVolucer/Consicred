import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { legalPages, topics } from "@/lib/content";

export function generateStaticParams() {
  return [...Object.keys(topics), ...Object.keys(legalPages)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = topics[slug] || legalPages[slug];
  if (!page) {
    return {};
  }

  return {
    title: `${page.title} | Consicred`,
    description: page.lead,
  };
}

export default async function TopicPage({ params }) {
  const { slug } = await params;
  const topic = topics[slug];
  const legal = legalPages[slug];
  const page = topic || legal;

  if (!page) {
    notFound();
  }

  return (
    <main className="subpage-main topic-page">
      <section className={topic ? "topic-hero" : "topic-hero legal-hero"}>
        <div className="topic-copy">
          <p className="eyebrow">{topic ? page.group : "Legal"}</p>
          <h1>{page.title}</h1>
          <p>{page.lead}</p>
          {topic ? (
            <Link className="button primary" href="/#simular">
              Simular agora
            </Link>
          ) : null}
        </div>
        {topic ? (
          <div className="topic-image">
            <Image src={page.image} alt={`${page.title} Consicred`} width={760} height={520} priority />
          </div>
        ) : null}
      </section>

      {topic ? <TopicContent page={page} /> : <LegalContent page={page} />}
    </main>
  );
}

function TopicContent({ page }) {
  return (
    <section className="subpage-section topic-content">
      <article className="info-card">
        <h2>Como funciona</h2>
        <p>{page.text}</p>
        <ul>
          {page.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
      <article className="info-card accent-card">
        <h2>Atendimento Consicred</h2>
        <p>Converse com nosso time para entender possibilidades, documentos e próximos passos antes de contratar.</p>
        <Link className="button primary" href="/contato">
          Falar com atendimento
        </Link>
      </article>
    </section>
  );
}

function LegalContent({ page }) {
  return (
    <section className="subpage-section legal-document">
      <article className="info-card">
        {page.sections.map(([title, ...paragraphs]) => (
          <div key={title}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </article>
    </section>
  );
}
