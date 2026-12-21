export function InformacionMascota() {
  return (
    <article className="bloque-informacion detalle-mascota__card">
      <div className="encabezado-bloque detalle-mascota__encabezado">
        <h2>Peso y condiciones</h2>
      </div>

      <p className="detalle-mascota__nota-ejemplo">
        Valores ilustrativos de ejemplo; no corresponden a registros clínicos
        reales.
      </p>

      <dl className="detalle-mascota__condiciones">
        <div className="detalle-mascota__condicion">
          <dt>Peso actual</dt>
          <dd>1,2 kg <span>Ejemplo</span></dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Articulaciones</dt>
          <dd>Sin observaciones <span>Ejemplo</span></dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Piel y pelaje</dt>
          <dd>Sin observaciones <span>Ejemplo</span></dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Digestivo</dt>
          <dd>Sin observaciones <span>Ejemplo</span></dd>
        </div>
      </dl>
    </article>
  )
}