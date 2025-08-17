import Link from 'next/link';

export default function Page() {
  return (
    <section className="hero">
      <h1>Cierra tu PPA (Power Purchase Agreement) online, con seguridad eIDAS (Electronic IDentification, Authentication and trust Services) y en días, no meses.</h1>
      <p>Marketplace para PPA físicos y VPPA (Virtual Power Purchase Agreement) con term-sheets estandarizados, negociación guiada y firma QES (Qualified Electronic Signature).</p>
      <div className="cta">
        <Link className="btn" href="/marketplace">Explorar ofertas</Link>
        <Link className="btn-outline" href="/acceder">Publicar mi planta</Link>
      </div>
      <div className="benefits">
        <div><h3>Simple</h3><p>Wizard paso a paso hasta la firma.</p></div>
        <div><h3>Robusto</h3><p>Evidencias legales, sello de tiempo y custodia.</p></div>
        <div><h3>Eficiente</h3><p>Plantillas y guardrails que evitan redlines infinitos.</p></div>
      </div>
    </section>
  );
}
