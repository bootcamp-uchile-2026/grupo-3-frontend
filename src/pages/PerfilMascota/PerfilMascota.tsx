import { Link, useParams } from 'react-router-dom'
import { DatosMascota } from '../../components/DatosMascota/DatosMascota'
import { InformacionMascota } from '../../components/InformacionMascota/InformacionMascota'
import { ResumenHistorialMascota } from '../../components/ResumenHistorialMascota/ResumenHistorialMascota'
import { ResumenVacunasMascota } from '../../components/ResumenVacunasMascota/ResumenVacunasMascota'
import { mascotasMock } from '../../data/mascotasMock'

export function PerfilMascota() {
  const { petId } = useParams<{ petId: string }>()
  const mascota = petId
    ? mascotasMock.find((pet) => pet.id === petId)
    : mascotasMock[0]

  if (!mascota) {
    return (
      <section className="perfil-mascota-no-encontrada">
        <h1>Mascota no encontrada</h1>
        <Link to="/mi-perfil/mascotas">Volver a Mis mascotas</Link>
      </section>
    )
  }

  return (
    <div className="datos-detalle-mascota">
      <DatosMascota
        name={mascota.name}
        photo={mascota.photo}
        species={mascota.species}
        age={mascota.age}
        sex={mascota.sex}
      />

      <section className="detalle-mascota" aria-label={`Información de ${mascota.name}`}>
        <ResumenVacunasMascota petId={mascota.id} />
        <ResumenHistorialMascota petId={mascota.id} />
        <InformacionMascota />
      </section>
    </div>
  )
}
