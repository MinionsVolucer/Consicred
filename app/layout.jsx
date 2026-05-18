import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import ScrollReveal from "@/components/ScrollReveal";

const siteUrl = "https://www.consicred.com.br";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Consicred | Crédito consignado com atendimento humano",
    template: "%s | Consicred",
  },
  description:
    "Simule seu crédito consignado com a Consicred. Atendimento rápido, taxas competitivas e orientação para aposentados, pensionistas, servidores e trabalhadores CLT.",
  applicationName: "Consicred",
  keywords: [
    "crédito consignado",
    "consignado INSS",
    "servidor público",
    "portabilidade de crédito",
    "refinanciamento",
    "Consicred",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Consicred",
    title: "Consicred | Crédito consignado com atendimento humano",
    description:
      "Simule seu crédito consignado com a Consicred. Atendimento humano e orientação clara para aposentados, servidores e CLT.",
    images: [
      {
        url: "/images/hero-consicred.png",
        width: 1200,
        height: 630,
        alt: "Consicred — crédito consignado com atendimento humano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Consicred | Crédito consignado com atendimento humano",
    description:
      "Simule seu crédito consignado com a Consicred. Atendimento humano e orientação clara.",
    images: ["/images/hero-consicred.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        {children}
        <Footer />
        <CookieBanner />
        <ScrollReveal />
      </body>
    </html>
  );
}
