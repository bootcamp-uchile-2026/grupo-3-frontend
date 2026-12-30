import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { DatosMascota } from '../../components/DatosMascota/DatosMascota'
import { InformacionMascota } from '../../components/InformacionMascota/InformacionMascota'
import { ApiError } from '../../services/apiClient'
import { obtenerPerfilAutenticado } from '../../services/auth'
import { obtenerMascota, obtenerMascotasDelDuenio } from '../../services/mascotas'
import type { MascotaApi } from '../../schemas/mascotas'

type EstadoMascota =
  | { petId: string | null; status: 'loading' }
  | { petId: string; status: 'error'; message: string }
  | { petId: string; status: 'not-found' }
  | { petId: string; status: 'ready'; mascota: MascotaApi }

export function PerfilMascota() {
  const { petId } = useParams<{ petId: string }>()
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<EstadoMascota>({ petId: null, status: 'loading' })

  useEffect(() => {
    const id = petId ?? ''
    if (!id) return
    const controller = new AbortController()
    let active = true

    async function cargarMascota() {
      setState({ petId: id, status: 'loading' })
      try {
        const profile = await obtenerPerfilAutenticado(controller.signal)
        const mascotasDelDuenio = await obtenerMascotasDelDuenio(
          profile.sub,
          controller.signal,
        )
        if (
          !mascotasDelDuenio.some(
            (mascota) => mascota.id === id && mascota.duenioId === profile.sub,
          )
        ) {
          if (active) setState({ petId: id, status: 'not-found' })
          return
        }

        const mascota = await obtenerMascota(id, controller.signal)
        if (mascota.duenioId !== profile.sub) {
          if (active) setState({ petId: id, status: 'not-found' })
          return
        }
        if (active) setState({ petId: id, status: 'ready', mascota })
      } catch (error) {
        if (!active || (error instanceof Error && error.name === 'AbortError')) return
        if (error instanceof ApiError && error.status === 404) {
          setState({ petId: id, status: 'not-found' })
        } else {
          setState({
            petId: id,
            status: 'error',
            message: error instanceof Error
              ? error.message
              : 'No se pudo cargar la mascota. Inténtalo nuevamente.',
          })
        }
      }
    }

    void cargarMascota()
    return () => {
      active = false
      controller.abort()
    }
  }, [petId, reloadKey])

  if (!petId) {
    return (
      <section className="perfil-mascota-no-encontrada">
        <h1>No se seleccionó una mascota</h1>
        <Link to="/mi-perfil/mascotas">Volver a Mis mascotas</Link>
      </section>
    )
  }

  if (state.petId !== petId || state.status === 'loading') {
    return (
      <section className="perfil-mascota-no-encontrada" role="status">
        <p>Cargando información de la mascota…</p>
      </section>
    )
  }

  if (state.status === 'not-found') {
    return (
      <section className="perfil-mascota-no-encontrada">
        <h1>Mascota no encontrada</h1>
        <Link to="/mi-perfil/mascotas">Volver a Mis mascotas</Link>
      </section>
    )
  }

  if (state.status === 'error') {
    return (
      <section className="perfil-mascota-no-encontrada" role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={() => setReloadKey((key) => key + 1)}>
          Reintentar
        </button>
        <Link to="/mi-perfil/mascotas">Volver a Mis mascotas</Link>
      </section>
    )
  }

  const mascota = state.mascota
  const edad = mascota.edad === 0
    ? 'Menos de 1 año'
    : mascota.edad === 1
      ? '1 año'
      : `${mascota.edad} años`

  return (
    <div className="datos-detalle-mascota">
      <DatosMascota
        name={mascota.nombre}
        photo={mascota.foto ?? undefined}
        species={mascota.especie ?? 'Sin especificar'}
        breed={mascota.raza}
        age={edad}
        sex={mascota.sexo ?? 'Sin especificar'}
      />

      <section className="detalle-mascota" aria-label={`Información de ${mascota.nombre}`}>
        <article className="detalle-mascota__card">
          <h2>Historial Médico</h2>
          <p>La consulta de registros médicos aún no está disponible.</p>
        </article>
        <article className="detalle-mascota__card">
          <h2>Registro de vacunas</h2>
          <p>La consulta de vacunas aún no está disponible.</p>
        </article>
        <InformacionMascota mascota={mascota} />
      </section>
    </div>
  )
}
