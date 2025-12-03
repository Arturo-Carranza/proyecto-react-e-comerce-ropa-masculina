import { useEffect, useState } from "react";
import CartWidget from "./CartWidget";

export default function NavBar({
  brand = "Good Looking Clothes",
  links = [
    { label: "Inicio", href: "#" },
    { label: "Tienda", href: "#tienda" },
    { label: "Ofertas", href: "#ofertas" },
    { label: "Contacto", href: "#contacto" },
  ],
  cartCount = 0,
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => window.innerWidth > 720 && setOpen(false);
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#" onClick={() => setOpen(false)}>
          <span className="navbar__logo" aria-hidden="true">GLC</span>
          <span className="navbar__brandText">{brand}</span>
        </a>

        <nav
          id="primary-nav"
          className={`navbar__nav ${open ? "navbar__nav--open" : ""}`}
          aria-label="Navegación principal"
        >
          {links.map((l) => (
            <a
              key={l.label}
              className="navbar__link"
              href={l.href}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            className="navbar__toggle"
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="burger" aria-hidden="true">
              <span className="burger__bar" />
              <span className="burger__bar" />
              <span className="burger__bar" />
            </span>
          </button>

          <CartWidget count={cartCount} />
        </div>
      </div>
    </header>
  );
}