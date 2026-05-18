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

function Dropdown({ label, items, open, onToggle, onNavigate }) {
  return (
    <div className={`dropdown ${open ? "is-open" : ""}`}>
      <button type="button" aria-expanded={open} onClick={onToggle}>
        {label} <span aria-hidden="true">▾</span>
      </button>
      <div className="dropdown-menu">
        {items.map(([itemLabel, href]) => (
          <Link href={href} key={href} onClick={onNavigate}>
            {itemLabel}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const pathname = usePathname();

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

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
          onClick={(event) => {
            setOpen((value) => !value);
            setOpenDropdown(null);
            event.currentTarget.blur();
          }}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`menu ${open ? "is-open" : ""}`} id="menu">
          <Link className={pathname === "/" ? "active" : ""} href="/" onClick={closeMenu}>
            Home
          </Link>
          <Dropdown
            label="Produtos"
            items={products}
            open={openDropdown === "products"}
            onToggle={() => setOpenDropdown((value) => (value === "products" ? null : "products"))}
            onNavigate={closeMenu}
          />
          <Dropdown
            label="Legal"
            items={legal}
            open={openDropdown === "legal"}
            onToggle={() => setOpenDropdown((value) => (value === "legal" ? null : "legal"))}
            onNavigate={closeMenu}
          />
          <Dropdown
            label="Institucional"
            items={institutional}
            open={openDropdown === "institutional"}
            onToggle={() => setOpenDropdown((value) => (value === "institutional" ? null : "institutional"))}
            onNavigate={closeMenu}
          />
          <Link href="/contato" onClick={closeMenu}>Contato</Link>
          <Link href="/chat" onClick={closeMenu}>Chat</Link>
        </div>
      </nav>
    </header>
  );
}
