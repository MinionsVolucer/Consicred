import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <Image src="/Camada 1.svg" alt="Consicred" width={220} height={54} />
      <p>
        A Consicred atua como correspondente e intermediadora de soluções financeiras. A aprovação
        de crédito está sujeita à análise das instituições parceiras.
      </p>
      <Link href="/">Home</Link>
    </footer>
  );
}
