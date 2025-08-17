const cards = [
  { title: 'FV 45 MW · Sevilla', detail: 'COD Q2-2026 · GO (Garantías de Origen) incluidas · Precio objetivo €xx/MWh' },
  { title: 'Demanda 12 GWh/año · Madrid', detail: 'Perfil baseload 1,5 MW · VPPA (Virtual Power Purchase Agreement) 7 años' }
];
export default function Marketplace() {
  return (
    <section>
      <h1>Marketplace</h1>
      <div className="grid">
        {cards.map((c, i) => (
          <div className="card" key={i}>
            <h3>{c.title}</h3>
            <p>{c.detail}</p>
            <button className="btn">Solicitar acceso</button>
          </div>
        ))}
      </div>
    </section>
  );
}
