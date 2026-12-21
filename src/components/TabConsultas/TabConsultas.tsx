import { useState } from "react";
import { FiltroClinicaVet, FILTROS_VACIOS, filtrar, type Filtros } from "../FiltroClinicaVet/FiltroClinicaVet";
import { Campo, ModalClinicaVet } from "../ModalClinicaVet/ModalClinicaVet";
import UIButton from "../UIKit/UIButton/UIButton";

type Consulta = {
  id: number;
  clinica: string;
  veterinario: string;
  fecha: string;
  descripcion: string;
};

const CONSULTAS: Consulta[] = [
  { id: 1, clinica: "Clínica 1", veterinario: "Veterinario 1", fecha: "2026-03-10", descripcion: "Control general" },
  { id: 2, clinica: "Clínica 2", veterinario: "Veterinario 2", fecha: "2026-05-22", descripcion: "Revisión dental" },
  { id: 3, clinica: "Clínica 1", veterinario: "Veterinario 3", fecha: "2026-08-01", descripcion: "Alergia en la piel" },
];

export function TabConsultas() {
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);
  const [modalAbierto, setModalAbierto] = useState(false);
  const filas = filtrar(CONSULTAS, filtros);
  const handleGuardar = (data: FormData) => {
    console.log(Object.fromEntries(data)); // en el Paso 6 lo guardamos de verdad
    setModalAbierto(false);
  };
  return (
    <>
      <div className="historial-consultas__encabezado">
        <h2>Registro de consultas</h2>
        <button type="button" className="btn-1" onClick={() => setModalAbierto(true)}>Agregar Consulta</button>
      </div>

      <div className="filtro-tabla">
        <FiltroClinicaVet prefix="consultas" onBuscar={setFiltros} />

        <div className="historial-consultas__lista">
          {filas.map((consulta) => (
            <article className="historial-consultas__tarjeta" key={consulta.id}>
              <div className="historial-consultas__tarjeta-encabezado">
                <h3>{consulta.descripcion}</h3>
                <span>{consulta.fecha}</span>
              </div>
              <dl className="historial-consultas__datos">
                <div>
                  <dt>Clínica</dt>
                  <dd>{consulta.clinica}</dd>
                </div>
                <div>
                  <dt>Veterinario</dt>
                  <dd>{consulta.veterinario}</dd>
                </div>
              </dl>
            </article>
          ))}
          {filas.length === 0 && (
            <p className="historial-consultas__vacio">
              No se encontraron consultas.
            </p>
          )}
        </div>
      </div>
      {modalAbierto && (
        <ModalClinicaVet
          titulo="Registrar consulta"
          className="modal-section--consulta"
          closeButtonLabel="Cerrar modal"
          closeIconSize={22}
          onClose={() => setModalAbierto(false)}
          onSubmit={handleGuardar}
          actions={
            <div className="consulta-modal__acciones">
              <UIButton variant="tertiary" size="M" onClick={() => setModalAbierto(false)}>
                Cancelar
              </UIButton>
              <UIButton variant="primary" size="M" type="submit">
                Registrar consulta
              </UIButton>
            </div>
          }
        >
          <div className="consulta-modal__campos">
            <Campo label="Motivo" id="consulta-desc">
              <textarea id="consulta-desc" name="descripcion" rows={4} />
            </Campo>
            <Campo label="Fecha de atención" id="consulta-fecha">
              <input type="date" id="consulta-fecha" name="fecha" />
            </Campo>
            <Campo label="Tipo" id="consulta-tipo">
              <input type="text" id="consulta-tipo" name="tipo" />
            </Campo>
            <Campo label="Clínica" id="consulta-clinica">
              <input type="text" id="consulta-clinica" name="clinica" />
            </Campo>
            <Campo label="Veterinario" id="consulta-vet">
              <input type="text" id="consulta-vet" name="veterinario" />
            </Campo>
          </div>
        </ModalClinicaVet>
      )}
    </>
  );
}