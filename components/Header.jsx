"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const products = [
  ["Consignado INSS", "/consignado-inss"],
  ["Servidor público", "/servidor-publico"],
  ["Portabilidade", "/portabilidade"],
  ["Refinanciamento", "/refinanciamento"],
];

const legal = [
  ["Política de privacidade", "/politica-privacidade"],
  ["Termos de uso", "/termos-uso"],
  ["Segurança", "/seguranca"],
];

const institutional = [
  ["Sobre a Consicred", "/sobre-consicred"],
  ["Atendimento", "/atendimento"],
  ["Parceiros", "/parceiros"],
];

function Dropdown({ label, items }) {
  return (
    <div className="dropdown">
      <button type="button">
        {label} <span aria-hidden="true">▾</span>
      </button>
      <div className="dropdown-menu">
        {items.map(([itemLabel, href]) => (
          <Link href={href} key={href}>
            {itemLabel}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header" id="topo">
      <nav className="nav" aria-label="Navegação principal">
        <Link className="brand" href="/" aria-label="Consicred">
          <Image src="/Camada 1.svg" alt="Consicred" width={210} height={51} priority />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`menu ${open ? "is-open" : ""}`} id="menu" onClick={() => setOpen(false)}>
          <Link className={pathname === "/" ? "active" : ""} href="/">
            Home
          </Link>
          <Dropdown label="Produtos" items={products} />
          <Dropdown label="Legal" items={legal} />
          <Dropdown label="Institucional" items={institutional} />
          <Link href="/contato">Contato</Link>
          <Link href="/chat">Chat</Link>
        </div>
      </nav>
    </header>
  );
}
