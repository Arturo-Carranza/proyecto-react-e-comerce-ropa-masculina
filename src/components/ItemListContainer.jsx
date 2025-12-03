export default function ItemListContainer({ greeting, subtitle }) {
  return (
    <section className="container" id="tienda">
      <div className="hero">
        <p className="hero__kicker">Ropa masculina</p>
        <h1 className="hero__title">{greeting}</h1>
        {subtitle ? <p className="hero__subtitle">{subtitle}</p> : null}

        <div className="hero__hint">
          (Este contenedor mostrará el catálogo de productos más adelante)
        </div>
      </div>
    </section>
  );
}