import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { UICheckbox } from '../../components/UIKit/UICheckbox/UICheckbox'
import { UIDropdown, type DropdownOption } from '../../components/UIKit/UIDropdown/UIDropdown'
import { UIInput } from '../../components/UIKit/UIInput/UIInput'
import UIRadio from '../../components/UIKit/UIRadio/UIRadio'
import UIButton from '../../components/UIKit/UIButton/UIButton'
import { IconCamera } from '../../components/UIKit/UIIcons/IconCamera'
import { IconChevronDown } from '../../components/UIKit/UIIcons/IconChevronDown'
import { IconCircleQuestionMark } from '../../components/UIKit/UIIcons/IconCircleQuestionMark'
import { IconX } from '../../components/UIKit/UIIcons/IconX'

type RegistrarMascotaModalProps = {
  onClose: () => void
}

type RegistrationForm = {
  name: string
  petType: string
  breed: string
  sex: string
  day: string
  month: string
  year: string
  unknownBirthDate: boolean
  approximateAgeEnabled: boolean
  approximateAge: string
  approximateAgeUnit: string
  weight: string
  allergies: string
  illnesses: string
  description: string
  photoName: string
}

const INITIAL_FORM: RegistrationForm = {
  name: '',
  petType: '',
  breed: '',
  sex: '',
  day: '',
  month: '',
  year: '',
  unknownBirthDate: false,
  approximateAgeEnabled: false,
  approximateAge: '',
  approximateAgeUnit: 'años',
  weight: '',
  allergies: '',
  illnesses: '',
  description: '',
  photoName: '',
}

const PET_TYPES: DropdownOption[] = [
  { value: 'perro', label: 'Perro' },
  { value: 'gato', label: 'Gato' },
  { value: 'huron', label: 'Hurón' },
  { value: 'ave', label: 'Ave' },
  { value: 'conejo', label: 'Conejo' },
  { value: 'roedor', label: 'Roedor' },
  { value: 'reptil', label: 'Reptil' },
]

const BREEDS_BY_TYPE: Record<string, DropdownOption[]> = {
  perro: [
    { value: 'mestizo', label: 'Mestizo' },
    { value: 'labrador', label: 'Labrador' },
    { value: 'poodle', label: 'Poodle' },
  ],
  gato: [
    { value: 'mestizo', label: 'Mestizo' },
    { value: 'persa', label: 'Persa' },
    { value: 'siames', label: 'Siamés' },
  ],
  huron: [
    { value: 'huron-estandar', label: 'Hurón estándar' },
    { value: 'huron-angora', label: 'Hurón angora' },
  ],
  ave: [
    { value: 'canario', label: 'Canario' },
    { value: 'periquito', label: 'Periquito' },
  ],
  conejo: [
    { value: 'enano', label: 'Enano' },
    { value: 'belier', label: 'Bélier' },
  ],
  roedor: [
    { value: 'hamster', label: 'Hámster' },
    { value: 'cobaya', label: 'Cobaya' },
  ],
  reptil: [
    { value: 'tortuga', label: 'Tortuga' },
    { value: 'gecko', label: 'Gecko' },
  ],
}

const DAYS: DropdownOption[] = Array.from({ length: 31 }, (_, index) => {
  const day = String(index + 1).padStart(2, '0')
  return { value: day, label: day }
})

const MONTHS: DropdownOption[] = [
  { value: '01', label: 'Enero' },
  { value: '02', label: 'Febrero' },
  { value: '03', label: 'Marzo' },
  { value: '04', label: 'Abril' },
  { value: '05', label: 'Mayo' },
  { value: '06', label: 'Junio' },
  { value: '07', label: 'Julio' },
  { value: '08', label: 'Agosto' },
  { value: '09', label: 'Septiembre' },
  { value: '10', label: 'Octubre' },
  { value: '11', label: 'Noviembre' },
  { value: '12', label: 'Diciembre' },
]

const currentYear = new Date().getFullYear()
const YEARS: DropdownOption[] = Array.from({ length: 31 }, (_, index) => {
  const year = String(currentYear - index)
  return { value: year, label: year }
})

const AGE_UNITS: DropdownOption[] = [
  { value: 'años', label: 'Años' },
  { value: 'meses', label: 'Meses' },
]

export function RegistrarMascotaModal({ onClose }: RegistrarMascotaModalProps) {
  const [form, setForm] = useState<RegistrationForm>(INITIAL_FORM)
  const breedOptions = BREEDS_BY_TYPE[form.petType] ?? []

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function updateField<Key extends keyof RegistrationForm>(
    field: Key,
    value: RegistrationForm[Key],
  ) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('photoName', event.target.files?.[0]?.name ?? '')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onClose()
  }

  function handleUnknownBirthDateChange(checked: boolean) {
    updateField('unknownBirthDate', checked)
    if (!checked) {
      updateField('approximateAgeEnabled', false)
      updateField('approximateAge', '')
    }
  }

  return (
    <div className="mis-mascotas__modal-backdrop">
      <section
        className="mis-mascotas__modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mis-mascotas-modal-title"
      >
        <header className="mis-mascotas__modal-header">
          <h2 className="mis-mascotas__modal-title" id="mis-mascotas-modal-title">
            Registrar mascota
          </h2>
          <button
            className="mis-mascotas__modal-close"
            type="button"
            aria-label="Cerrar modal"
            onClick={onClose}
          >
            <IconX color="var(--terciario-70-color)" size={20} aria-hidden="true" />
          </button>
        </header>

        <form className="mis-mascotas__modal-form" onSubmit={handleSubmit}>
          <div className="mis-mascotas__modal-identity">
            <label className="mis-mascotas__photo-upload">
              <input
                className="mis-mascotas__photo-input"
                type="file"
                accept="image/*"
                aria-label="Agregar fotografía de la mascota"
                onChange={handlePhotoChange}
              />
              <IconCamera
                className="mis-mascotas__photo-icon"
                color="var(--primario-90-color)"
                size={32}
                aria-hidden="true"
              />
              <span className="mis-mascotas__photo-label">
                {form.photoName || 'Agregar fotografía'}
              </span>
            </label>

            <div className="mis-mascotas__modal-identity-fields">
              <UIInput
                label="Nombre de la mascota"
                name="nombre"
                value={form.name}
                onChange={(value) => updateField('name', value)}
              />

              <div className="mis-mascotas__modal-fields-grid">
                <UIDropdown
                  label="Tipo de mascota"
                  placeholder="Seleccionar tipo"
                  options={PET_TYPES}
                  value={form.petType}
                  onChange={(value) => {
                    updateField('petType', value)
                    updateField('breed', '')
                  }}
                  name="tipo"
                />
                <UIDropdown
                  label="Raza"
                  placeholder={form.petType ? 'Seleccionar raza' : 'Selecciona primero el tipo'}
                  options={breedOptions}
                  value={form.breed}
                  onChange={(value) => updateField('breed', value)}
                  disabled={!form.petType}
                  name="raza"
                />
              </div>
            </div>
          </div>

          <fieldset className="mis-mascotas__modal-fieldset">
            <legend className="mis-mascotas__modal-field-title">Sexo</legend>
            <div className="mis-mascotas__modal-radio-group">
              <UIRadio
                name="sexo"
                value="Macho"
                label="Macho"
                checked={form.sex === 'Macho'}
                onChange={(value) => updateField('sex', value)}
              />
              <UIRadio
                name="sexo"
                value="Hembra"
                label="Hembra"
                checked={form.sex === 'Hembra'}
                onChange={(value) => updateField('sex', value)}
              />
            </div>
          </fieldset>

          <fieldset className="mis-mascotas__modal-fieldset">
            <legend className="mis-mascotas__modal-field-title">Fecha de nacimiento</legend>
            {!form.unknownBirthDate && (
              <div className="mis-mascotas__modal-date-grid">
                <UIDropdown
                  label="Día"
                  placeholder="Día"
                  options={DAYS}
                  value={form.day}
                  onChange={(value) => updateField('day', value)}
                  name="dia"
                />
                <UIDropdown
                  label="Mes"
                  placeholder="Mes"
                  options={MONTHS}
                  value={form.month}
                  onChange={(value) => updateField('month', value)}
                  name="mes"
                />
                <UIDropdown
                  label="Año"
                  placeholder="Año"
                  options={YEARS}
                  value={form.year}
                  onChange={(value) => updateField('year', value)}
                  name="anio"
                />
              </div>
            )}

            <div className="mis-mascotas__modal-age-options">
              <UICheckbox
                label="No conozco la fecha de nacimiento"
                checked={form.unknownBirthDate}
                onChange={handleUnknownBirthDateChange}
                name="fecha-desconocida"
              />
              {form.unknownBirthDate && (
                <UICheckbox
                  label="Ingresar edad aproximada"
                  checked={form.approximateAgeEnabled}
                  onChange={(checked) => updateField('approximateAgeEnabled', checked)}
                  name="edad-aproximada"
                />
              )}
            </div>

            {form.unknownBirthDate && form.approximateAgeEnabled && (
              <div className="mis-mascotas__modal-age-grid">
                <UIInput
                  label="Edad aproximada"
                  type="number"
                  inputMode="numeric"
                  value={form.approximateAge}
                  onChange={(value) => updateField('approximateAge', value)}
                />
                <UIDropdown
                  label="Unidad"
                  options={AGE_UNITS}
                  value={form.approximateAgeUnit}
                  onChange={(value) => updateField('approximateAgeUnit', value)}
                  name="unidad-edad"
                />
              </div>
            )}
          </fieldset>

          <aside className="mis-mascotas__modal-info" role="note">
            <IconCircleQuestionMark
              className="mis-mascotas__modal-info-icon"
              color="var(--info-80-color)"
              size={24}
              aria-hidden="true"
            />
            <p>
              Completa los datos de tu mascota para mantener su información organizada.
              Puedes agregar los datos adicionales cuando quieras.
            </p>
          </aside>

          <details className="mis-mascotas__modal-additional">
            <summary className="mis-mascotas__modal-additional-summary">
              <span>Información adicional</span>
              <IconChevronDown
                className="mis-mascotas__modal-additional-icon"
                color="var(--terciario-70-color)"
                size={18}
                aria-hidden="true"
              />
            </summary>
            <div className="mis-mascotas__modal-fields-grid">
              <UIInput
                label="Peso"
                type="number"
                inputMode="decimal"
                value={form.weight}
                onChange={(value) => updateField('weight', value)}
              />
              <UIInput
                label="Alergias"
                value={form.allergies}
                onChange={(value) => updateField('allergies', value)}
              />
              <UIInput
                label="Enfermedades"
                value={form.illnesses}
                onChange={(value) => updateField('illnesses', value)}
              />
            </div>
          </details>

          <label className="mis-mascotas__modal-description">
            <span className="mis-mascotas__modal-field-title">Descripción</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
            />
          </label>

          <footer className="mis-mascotas__modal-actions">
            <UIButton variant="tertiary" size="M" onClick={onClose}>
              Cancelar
            </UIButton>
            <UIButton variant="primary" size="M" type="submit">
              Registrar mascota
            </UIButton>
          </footer>
        </form>
      </section>
    </div>
  )
}
