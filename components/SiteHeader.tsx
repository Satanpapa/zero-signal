import Link from "next/link";

const links = [
  { href: "/archive", label: "АРХИВ" },
  { href: "/terminal", label: "ТЕРМИНАЛ" },
  { href: "/join", label: "ПОЛУЧИТЬ ДОСТУП" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="ZERO SIGNAL — главная">
        <span className="brand-mark">ZS</span>
        <span className="brand-copy">
          <strong>ZERO SIGNAL</strong>
          <small>INDEPENDENT ARCHIVE NODE</small>
        </span>
      </Link>
      <nav className="main-nav" aria-label="Основная навигация">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>{link.label}</Link>
        ))}
      </nav>
      <span className="system-state"><i /> NODE ONLINE</span>
    </header>
  );
}