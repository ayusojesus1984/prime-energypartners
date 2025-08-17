export default function Acceder() {
  return (
    <section>
      <h1>Acceder</h1>
      <p>En el MVP (Minimum Viable Product), el acceso es sólo por invitación. Próximamente registro de organizaciones y wizard.</p>
      <form className="form" onSubmit={(e)=>e.preventDefault()}>
        <label>Correo corporativo</label>
        <input type="email" placeholder="tu@empresa.com" />
        <button className="btn">Solicitar invitación</button>
      </form>
    </section>
  );
}
