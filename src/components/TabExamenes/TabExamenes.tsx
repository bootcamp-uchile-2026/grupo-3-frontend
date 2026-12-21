import { useState, type ChangeEvent } from "react";
import { Campo, ModalClinicaVet } from "../ModalClinicaVet/ModalClinicaVet";
import UIButton from "../UIKit/UIButton/UIButton";

type Examen = {
    id: number;
    nombre: string;
    tipo: string;
    fecha: string;
    clinica: string;
};

type FiltrosExamen = {
    buscar: string;
    tipo: string;
    fecha: string;
    clinica: string;
};

const EXAMENES: Examen[] = [
    { id: 1, nombre: "Hemograma", tipo: "Tipo 1", fecha: "2026-04-12", clinica: "Clínica 1" },
    { id: 2, nombre: "Radiografía de tórax", tipo: "Tipo 2", fecha: "2026-07-03", clinica: "Clínica 2" },
    { id: 3, nombre: "Perfil renal", tipo: "Tipo 1", fecha: "2026-08-19", clinica: "Clínica 1" },
];

const TIPOS = ["Tipo 1", "Tipo 2", "Tipo 3"];
const CLINICAS = ["Clínica 1", "Clínica 2", "Clínica 3"];

const FILTROS_VACIOS: FiltrosExamen = { buscar: "", tipo: "", fecha: "", clinica: "" };

export function TabExamenes() {
    const [filtros, setFiltros] = useState<FiltrosExamen>(FILTROS_VACIOS);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFiltros((prev) => ({ ...prev, [name]: value }));
    };

    const filas = EXAMENES.filter(
        (x) =>
            (!filtros.buscar ||
                x.nombre.toLowerCase().includes(filtros.buscar.toLowerCase())) &&
            (!filtros.tipo || x.tipo === filtros.tipo) &&
            (!filtros.fecha || x.fecha === filtros.fecha) &&
            (!filtros.clinica || x.clinica === filtros.clinica)
    );
    const [modalAbierto, setModalAbierto] = useState(false);

    const handleGuardar = (data: FormData) => {
        console.log(Object.fromEntries(data)); // en el Paso 6 lo guardamos de verdad
        setModalAbierto(false);
    };
    return (
        <>
            <div className="historial-examenes__encabezado">
                <h2>Registro de exámenes</h2>
                <button type="button" className="btn-1" onClick={() => setModalAbierto(true)}>
                    Agregar Examen
                </button>
            </div>

            <div className="historial-examenes__contenedor">
                <div className="historial-examenes__filtros">
                    <form className="form-row" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="examenes-buscar">Examen</label>
                            <input
                                type="text"
                                id="examenes-buscar"
                                name="buscar"
                                placeholder="Buscar"
                                value={filtros.buscar}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="examenes-tipo">Tipo</label>
                            <select
                                id="examenes-tipo"
                                name="tipo"
                                value={filtros.tipo}
                                onChange={handleChange}
                            >
                                <option value="">Todos</option>
                                {TIPOS.map((t) => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="examenes-fecha">Fecha</label>
                            <input
                                type="date"
                                id="examenes-fecha"
                                name="fecha"
                                value={filtros.fecha}
                                onChange={handleChange}
                                onClick={(e) => e.currentTarget.showPicker?.()}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="examenes-clinica">Clínica</label>
                            <select
                                id="examenes-clinica"
                                name="clinica"
                                value={filtros.clinica}
                                onChange={handleChange}
                            >
                                <option value="">Todas</option>
                                {CLINICAS.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </form>
                </div>

                <div className="historial-examenes__lista">
                    {filas.map((examen) => (
                        <article className="historial-examenes__tarjeta" key={examen.id}>
                            <div className="historial-examenes__tarjeta-encabezado">
                                <h3>{examen.nombre}</h3>
                                <span>{examen.fecha}</span>
                            </div>
                            <dl className="historial-examenes__datos">
                                <div>
                                    <dt>Tipo</dt>
                                    <dd>{examen.tipo}</dd>
                                </div>
                                <div>
                                    <dt>Clínica</dt>
                                    <dd>{examen.clinica}</dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                    {filas.length === 0 && (
                        <p className="historial-examenes__vacio">
                            No se encontraron exámenes.
                        </p>
                    )}
                </div>
            </div>
            {modalAbierto && (
                <ModalClinicaVet
                    titulo="Registrar examen"
                    className="modal-section--examen"
                    closeButtonLabel="Cerrar modal"
                    closeIconSize={22}
                    onClose={() => setModalAbierto(false)}
                    onSubmit={handleGuardar}
                    actions={
                        <div className="examen-modal__acciones">
                            <UIButton variant="tertiary" size="M" onClick={() => setModalAbierto(false)}>
                                Cancelar
                            </UIButton>
                            <UIButton variant="primary" size="M" type="submit">
                                Registrar examen
                            </UIButton>
                        </div>
                    }
                >
                    <section className="examen-modal__seccion" aria-labelledby="examen-info-heading">
                        <h4 id="examen-info-heading">Información del examen</h4>
                        <div className="examen-modal__campos">
                            <Campo label="Nombre del examen" id="examen-nombre">
                                <input type="text" id="examen-nombre" name="nombre" />
                            </Campo>
                            <Campo label="Fecha del examen" id="examen-fecha">
                                <input type="date" id="examen-fecha" name="fecha" />
                            </Campo>
                            <Campo label="Veterinario responsable" id="examen-veterinario">
                                <input type="text" id="examen-veterinario" name="veterinario" />
                            </Campo>
                            <Campo label="Clínica veterinaria" id="examen-clinica">
                                <input type="text" id="examen-clinica" name="clinica" />
                            </Campo>
                            <Campo label="Tipo" id="examen-tipo">
                                <select id="examen-tipo" name="tipo">
                                    {TIPOS.map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </Campo>
                        </div>
                    </section>

                    <div className="examen-modal__resultado">
                        <label htmlFor="examen-resultado">Adjuntar resultado</label>
                        <input
                            type="file"
                            id="examen-resultado"
                            name="resultado"
                            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                        />
                        <p>Selecciona un archivo PDF, JPG/JPEG o PNG. El archivo permanece en este dispositivo.</p>
                    </div>
                </ModalClinicaVet>
            )}
        </>
    );
}