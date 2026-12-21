import { Link } from 'react-router-dom'
import { useState } from 'react'
import UIButton from '../../components/UIKit/UIButton/UIButton'
import { IconAdd } from '../../components/UIKit/UIIcons/IconAdd'
import { IconBirthdayCake } from '../../components/UIKit/UIIcons/IconBirthdayCake'
import { IconDots } from '../../components/UIKit/UIIcons/IconDots'
import { IconFemale } from '../../components/UIKit/UIIcons/IconFemale'
import { IconMale } from '../../components/UIKit/UIIcons/IconMale'
import { IconPaw } from '../../components/UIKit/UIIcons/IconPaw'
import { mascotasMock } from '../../data/mascotasMock'
import { RegistrarMascotaModal } from './RegistrarMascotaModal'

export function MisMascotas() {
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false)

  return (
    <section className="mis-mascotas">
      <aside className="mis-mascotas__profile" aria-label="Perfil de usuario">
        <div className="mis-mascotas__avatar" role="img" aria-label="Avatar de Daniela">
          DC
        </div>
        <h2 className="mis-mascotas__profile-name">Daniela</h2>
        <p className="mis-mascotas__profile-email">daniela@example.com</p>
      </aside>

      <div className="mis-mascotas__content">
        <header className="mis-mascotas__header">
          <h1 className="mis-mascotas__title">Mis mascotas</h1>
          <UIButton
            className="mis-mascotas__add-button"
            iconRight={<IconAdd aria-hidden="true" />}
            onClick={() => setIsRegistrationModalOpen(true)}
          >
            Agregar mascota
          </UIButton>
        </header>

        <ul className="mis-mascotas__list">
          {mascotasMock.map((pet) => (
            <li className="mis-mascotas__list-item" key={pet.id}>
              <article className="mis-mascotas__card">
                <img
                  className="mis-mascotas__photo"
                  src={pet.photo}
                  alt={`${pet.species} ${pet.name}`}
                />

                <div className="mis-mascotas__details">
                  <h2 className="mis-mascotas__pet-name">{pet.name}</h2>
                  <div className="mis-mascotas__attribute">
                    <IconPaw
                      className="mis-mascotas__attribute-icon"
                      color="var(--primario-90-color)"
                      size={20}
                      aria-hidden="true"
                    />
                    <span>{pet.species}</span>
                  </div>
                  <div className="mis-mascotas__attribute">
                    {pet.sex === 'Hembra' ? (
                      <IconFemale
                        className="mis-mascotas__attribute-icon"
                        color="var(--primario-90-color)"
                        size={20}
                        aria-hidden="true"
                      />
                    ) : (
                      <IconMale
                        className="mis-mascotas__attribute-icon"
                        color="var(--primario-90-color)"
                        size={20}
                        aria-hidden="true"
                      />
                    )}
                    <span>{pet.sex}</span>
                  </div>
                  <div className="mis-mascotas__attribute">
                    <IconBirthdayCake
                      className="mis-mascotas__attribute-icon"
                      color="var(--primario-90-color)"
                      size={20}
                      aria-hidden="true"
                    />
                    <span>{pet.age}</span>
                  </div>
                </div>

                <div className="mis-mascotas__actions">
                  <button
                    className="mis-mascotas__options"
                    type="button"
                    aria-label={`Más opciones para ${pet.name}`}
                  >
                    <IconDots color="var(--terciario-70-color)" aria-hidden="true" />
                  </button>
                  <Link
                    className="mis-mascotas__view-button"
                    to={`/mi-perfil/perfil-mascota/${pet.id}`}
                    aria-label={`Ver mascota ${pet.name}`}
                  >
                    Ver mascota
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      {isRegistrationModalOpen && (
        <RegistrarMascotaModal onClose={() => setIsRegistrationModalOpen(false)} />
      )}
    </section>
  )
}
