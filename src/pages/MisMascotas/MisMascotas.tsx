import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import UIButton from '../../components/UIKit/UIButton/UIButton'
import { IconAdd } from '../../components/UIKit/UIIcons/IconAdd'
import { IconBirthdayCake } from '../../components/UIKit/UIIcons/IconBirthdayCake'
import { IconDots } from '../../components/UIKit/UIIcons/IconDots'
import { IconFemale } from '../../components/UIKit/UIIcons/IconFemale'
import { IconMale } from '../../components/UIKit/UIIcons/IconMale'
import { IconPaw } from '../../components/UIKit/UIIcons/IconPaw'
import { obtenerPerfilAutenticado } from '../../services/auth'
import { obtenerMascotasDelDuenio } from '../../services/mascotas'
import type { PerfilAutenticado } from '../../schemas/auth'
import type { MascotaApi } from '../../schemas/mascotas'
import { RegistrarMascotaModal } from './RegistrarMascotaModal'

type EstadoCarga =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; profile: PerfilAutenticado; pets: MascotaApi[] }

function mensajeError(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'No se pudieron cargar tus mascotas. Inténtalo nuevamente.'
}

function mostrarEdad(edad: number): string {
  if (edad === 0) return 'Menos de 1 año'
  return edad === 1 ? '1 año' : `${edad} años`
}

function iniciales(profile: PerfilAutenticado): string {
  return `${profile.nombre.trim().charAt(0)}${profile.apellidos.trim().charAt(0)}`.toUpperCase()
}

export function MisMascotas() {
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<EstadoCarga>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function cargarMascotas() {
      setState({ status: 'loading' })
      try {
        const profile = await obtenerPerfilAutenticado(controller.signal)
        const pets = await obtenerMascotasDelDuenio(profile.sub, controller.signal)
        if (active) setState({ status: 'ready', profile, pets })
      } catch (error) {
        if (!active || (error instanceof Error && error.name === 'AbortError')) return
        setState({ status: 'error', message: mensajeError(error) })
      }
    }

    void cargarMascotas()
    return () => {
      active = false
      controller.abort()
    }
  }, [reloadKey])

  function agregarMascota(mascota: MascotaApi) {
    setState((current) =>
      current.status === 'ready'
        ? { ...current, pets: [mascota, ...current.pets] }
        : current,
    )
  }

  return (
    <section className="mis-mascotas">
      <aside className="mis-mascotas__profile" aria-label="Perfil de usuario">
        {state.status === 'ready' ? (
          <>
            <div
              className="mis-mascotas__avatar"
              role="img"
              aria-label={`Iniciales de ${state.profile.nombre} ${state.profile.apellidos}`}
            >
              {iniciales(state.profile)}
            </div>
            <h2 className="mis-mascotas__profile-name">
              {state.profile.nombre} {state.profile.apellidos}
            </h2>
            <p className="mis-mascotas__profile-email">{state.profile.correoElectronico}</p>
          </>
        ) : (
          <p className="mis-mascotas__profile-email" aria-live="polite">
            {state.status === 'loading' ? 'Cargando perfil…' : 'Perfil no disponible'}
          </p>
        )}
      </aside>

      <div className="mis-mascotas__content">
        <header className="mis-mascotas__header">
          <h1 className="mis-mascotas__title">Mis mascotas</h1>
          {state.status === 'ready' && (
            <UIButton
              className="mis-mascotas__add-button"
              iconRight={<IconAdd aria-hidden="true" />}
              onClick={() => setIsRegistrationModalOpen(true)}
            >
              Agregar mascota
            </UIButton>
          )}
        </header>

        {state.status === 'loading' && (
          <p className="mis-mascotas__status" role="status">Cargando tus mascotas…</p>
        )}
        {state.status === 'error' && (
          <div className="mis-mascotas__status mis-mascotas__status--error" role="alert">
            <p>{state.message}</p>
            <UIButton variant="secondary" size="M" onClick={() => setReloadKey((key) => key + 1)}>
              Reintentar
            </UIButton>
          </div>
        )}
        {state.status === 'ready' && state.pets.length === 0 && (
          <p className="mis-mascotas__status" role="status">
            Aún no has registrado mascotas. Agrega una para comenzar.
          </p>
        )}
        {state.status === 'ready' && state.pets.length > 0 && (
          <ul className="mis-mascotas__list">
            {state.pets.map((pet) => (
              <li className="mis-mascotas__list-item" key={pet.id}>
                <article className="mis-mascotas__card">
                  {pet.foto ? (
                    <img
                      className="mis-mascotas__photo"
                      src={pet.foto}
                      alt={`Foto de ${pet.nombre}`}
                    />
                  ) : (
                    <div className="mis-mascotas__photo-placeholder" aria-hidden="true">
                      <IconPaw
                        className="mis-mascotas__attribute-icon"
                        color="var(--primario-90-color)"
                        size={44}
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div className="mis-mascotas__details">
                    <h2 className="mis-mascotas__pet-name">{pet.nombre}</h2>
                    <div className="mis-mascotas__attribute">
                      <IconPaw
                        className="mis-mascotas__attribute-icon"
                        color="var(--primario-90-color)"
                        size={20}
                        aria-hidden="true"
                      />
                      <span>{pet.especie ?? 'Sin especie especificada'}</span>
                    </div>
                    <div className="mis-mascotas__attribute">
                      {pet.sexo === 'Hembra' ? (
                        <IconFemale
                          className="mis-mascotas__attribute-icon"
                          color="var(--primario-90-color)"
                          size={20}
                          aria-hidden="true"
                        />
                      ) : pet.sexo === 'Macho' ? (
                        <IconMale
                          className="mis-mascotas__attribute-icon"
                          color="var(--primario-90-color)"
                          size={20}
                          aria-hidden="true"
                        />
                      ) : (
                        <IconPaw
                          className="mis-mascotas__attribute-icon"
                          color="var(--primario-90-color)"
                          size={20}
                          aria-hidden="true"
                        />
                      )}
                      <span>{pet.sexo ?? 'Sexo no especificado'}</span>
                    </div>
                    <div className="mis-mascotas__attribute">
                      <IconBirthdayCake
                        className="mis-mascotas__attribute-icon"
                        color="var(--primario-90-color)"
                        size={20}
                        aria-hidden="true"
                      />
                      <span>{mostrarEdad(pet.edad)}</span>
                    </div>
                  </div>

                  <div className="mis-mascotas__actions">
                    <button
                      className="mis-mascotas__options"
                      type="button"
                      aria-label={`Más opciones para ${pet.nombre}`}
                    >
                      <IconDots color="var(--terciario-70-color)" aria-hidden="true" />
                    </button>
                    <Link
                      className="mis-mascotas__view-button"
                      to={`/mi-perfil/perfil-mascota/${encodeURIComponent(pet.id)}`}
                      aria-label={`Ver mascota ${pet.nombre}`}
                    >
                      Ver mascota
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
      {isRegistrationModalOpen && state.status === 'ready' && (
        <RegistrarMascotaModal
          duenioId={state.profile.sub}
          onClose={() => setIsRegistrationModalOpen(false)}
          onCreated={agregarMascota}
        />
      )}
    </section>
  )
}
