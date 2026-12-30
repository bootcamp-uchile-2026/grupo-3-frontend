import { IconBirthdayCake } from '../UIKit/UIIcons/IconBirthdayCake'
import { IconFemale } from '../UIKit/UIIcons/IconFemale'
import { IconMale } from '../UIKit/UIIcons/IconMale'
import { IconPaw } from '../UIKit/UIIcons/IconPaw'

type DatosMascotaProps = {
  name: string
  photo?: string
  species: string
  breed?: string
  age: string
  sex: string
}

export function DatosMascota({ name, photo, species, breed, age, sex }: DatosMascotaProps) {
  return (
    <section className="datos-mascota">
      <div className="imagen-mascota">
        {photo ? (
          <img src={photo} alt={`Foto de ${name}`} />
        ) : (
          <IconPaw
            className="datos-mascota__placeholder-icon"
            color="var(--primario-90-color)"
            size={64}
            aria-hidden="true"
          />
        )}
      </div>

      <h1>{name}</h1>
      <dl className="datos-mascota__caracteristicas">
        <div className="datos-mascota__fila">
          <dt>
            <IconPaw
              className="datos-mascota__icono"
              size={20}
              aria-hidden="true"
            />
            Raza
          </dt>
          <dd>{breed ?? species}</dd>
        </div>
        <div className="datos-mascota__fila">
          <dt>
            {sex === 'Hembra' ? (
              <IconFemale
                className="datos-mascota__icono"
                size={20}
                aria-hidden="true"
              />
            ) : (
              <IconMale
                className="datos-mascota__icono"
                size={20}
                aria-hidden="true"
              />
            )}
            Sexo
          </dt>
          <dd>{sex}</dd>
        </div>
        <div className="datos-mascota__fila">
          <dt>
            <IconBirthdayCake
              className="datos-mascota__icono"
              size={20}
              aria-hidden="true"
            />
            Edad
          </dt>
          <dd>{age}</dd>
        </div>
      </dl>
    </section>
  )
}