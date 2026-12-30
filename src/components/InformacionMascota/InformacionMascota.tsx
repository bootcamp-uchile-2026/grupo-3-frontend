import type { MascotaApi } from '../../schemas/mascotas'

type InformacionMascotaProps = {
  mascota: MascotaApi
}

function mostrarLista(valores: string[] | null | undefined): string {
  if (valores == null) return 'Sin información'
  if (valores.length === 0) return 'Ninguna registrada'
  return valores.join(', ')
}

export function InformacionMascota({ mascota }: InformacionMascotaProps) {
  return (
    <article className="bloque-informacion detalle-mascota__card">
      <div className="encabezado-bloque detalle-mascota__encabezado">
        <h2>Información adicional</h2>
      </div>

      <dl className="detalle-mascota__condiciones">
        <div className="detalle-mascota__condicion">
          <dt>Peso</dt>
          <dd>{mascota.peso == null ? 'Sin información' : `${mascota.peso} kg`}</dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Alergias registradas</dt>
          <dd>{mostrarLista(mascota.alergias)}</dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Enfermedades preexistentes</dt>
          <dd>{mostrarLista(mascota.enfermedadesExistentes)}</dd>
        </div>
        <div className="detalle-mascota__condicion">
          <dt>Descripción</dt>
          <dd>{mascota.descripcionMascota || 'Sin descripción'}</dd>
        </div>
      </dl>
    </article>
  )
}