import { useState } from "react";
import { FiltroClinicaVet, FILTROS_VACIOS, filtrar, type Filtros } from "../FiltroClinicaVet/FiltroClinicaVet";
import { ModalClinicaVet } from "../ModalClinicaVet/ModalClinicaVet";
import UIButton from "../UIKit/UIButton/UIButton";
import { UIInput } from "../UIKit/UIInput/UIInput";

type Vacuna = {
    id: number;
    clinica: string;
    veterinario: string;
    fecha: string;
    vacuna: string;
    detalles: string;
};

const VACUNAS: Vacuna[] = [
    { id: 1, clinica: "Clínica 1", veterinario: "Veterinario 1", fecha: "2026-02-14", vacuna: "Vacuna 1", detalles: "Marca 1 · próxima dosis 2027-02-14" },
    { id: 2, clinica: "Clínica 3", veterinario: "Veterinario 2", fecha: "2026-06-30", vacuna: "Vacuna 2", detalles: "Marca 2 · próxima dosis 2026-12-30" },
];

type RegistroVacuna = {
    vacuna: string;
    marca: string;
    fecha: string;
    numeroDosis: string;
    proximaAplicacion: string;
    clinica: string;
    veterinario: string;
    lote: string;
};

const REGISTRO_VACUNA_INICIAL: RegistroVacuna = {
    vacuna: "Vacuna 1",
    marca: "Marca 1",
    fecha: "",
    numeroDosis: "1",
    proximaAplicacion: "",
    clinica: "",
    veterinario: "",
    lote: "",
};

export function TabVacunas() {
    const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);
    const filas = filtrar(VACUNAS, filtros);
    const [modalAbierto, setModalAbierto] = useState(false);
    const handleGuardar = (data: FormData) => {
        console.log(Object.fromEntries(data)); // en el Paso 6 lo guardamos de verdad
        setModalAbierto(false);
    };
    return (
        <>
            <div className="tab-head-vacuna">
                <input type="text" name="buscar" placeholder="Buscar" />
                <button type="button" className="btn-1" onClick={() => setModalAbierto(true)}>
                    Agregar Vacuna
                </button>
            </div>

            <div className="filtro-tabla">
                <FiltroClinicaVet prefix="vacunas" onBuscar={setFiltros} />

                <div className="historial-vacunas__lista">
                    {filas.map((v) => (
                        <article className="historial-vacunas__tarjeta" key={v.id}>
                            <div className="historial-vacunas__encabezado">
                                <h2>{v.vacuna}</h2>
                                <span>{v.fecha}</span>
                            </div>
                            <dl className="historial-vacunas__datos">
                                <div>
                                    <dt>Clínica</dt>
                                    <dd>{v.clinica}</dd>
                                </div>
                                <div>
                                    <dt>Veterinario</dt>
                                    <dd>{v.veterinario}</dd>
                                </div>
                                <div className="historial-vacunas__detalle">
                                    <dt>Detalles</dt>
                                    <dd>{v.detalles}</dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                    {filas.length === 0 && (
                        <p className="historial-vacunas__vacio">
                            No se encontraron registros de vacunas.
                        </p>
                    )}
                </div>
            </div>
            {modalAbierto && (
                <ModalRegistrarVacuna
                    onClose={() => setModalAbierto(false)}
                    onSubmit={handleGuardar}
                />
            )}
        </>
    );
}

function ModalRegistrarVacuna({
    onClose,
    onSubmit,
}: {
    onClose: () => void;
    onSubmit: (data: FormData) => void;
}) {
    const [registro, setRegistro] = useState(REGISTRO_VACUNA_INICIAL);
    const updateField = (field: keyof RegistroVacuna, value: string) => {
        setRegistro((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <ModalClinicaVet
            titulo="Registrar vacuna"
            className="modal-section--vacuna"
            closeButtonLabel="Cerrar modal"
            closeIconSize={22}
            onClose={onClose}
            onSubmit={onSubmit}
            actions={
                <div className="vacuna-modal__acciones">
                    <UIButton variant="tertiary" size="M" onClick={onClose}>
                        Cancelar
                    </UIButton>
                    <UIButton variant="primary" size="M" type="submit">
                        Registrar vacuna
                    </UIButton>
                </div>
            }
        >
            <section className="vacuna-modal__seccion" aria-labelledby="vacuna-info-heading">
                <h4 id="vacuna-info-heading">Información de la vacuna</h4>
                <div className="vacuna-modal__campos">
                    <div className="vacuna-modal__campo">
                        <label htmlFor="vacuna-nombre">Nombre de la vacuna</label>
                        <select
                            id="vacuna-nombre"
                            name="vacuna"
                            value={registro.vacuna}
                            onChange={(event) => updateField("vacuna", event.target.value)}
                        >
                            <option value="Vacuna 1">Vacuna 1</option>
                            <option value="Vacuna 2">Vacuna 2</option>
                            <option value="Vacuna 3">Vacuna 3</option>
                        </select>
                    </div>
                    <div className="vacuna-modal__campo">
                        <label htmlFor="vacuna-marca">Marca</label>
                        <select
                            id="vacuna-marca"
                            name="marca"
                            value={registro.marca}
                            onChange={(event) => updateField("marca", event.target.value)}
                        >
                            <option value="Marca 1">Marca 1</option>
                            <option value="Marca 2">Marca 2</option>
                            <option value="Marca 3">Marca 3</option>
                        </select>
                    </div>
                    <div className="vacuna-modal__campo">
                        <label htmlFor="vacuna-fecha">Fecha de aplicación</label>
                        <UIInput
                            id="vacuna-fecha"
                            className="vacuna-modal__control-sin-label"
                            label=""
                            type="date"
                            name="fecha"
                            value={registro.fecha}
                            onChange={(value) => updateField("fecha", value)}
                        />
                    </div>
                    <div className="vacuna-modal__campo">
                        <label htmlFor="vacuna-dosis">Número de dosis</label>
                        <UIInput
                            id="vacuna-dosis"
                            className="vacuna-modal__control-sin-label"
                            label=""
                            type="number"
                            name="numeroDosis"
                            value={registro.numeroDosis}
                            onChange={(value) => updateField("numeroDosis", value)}
                        />
                    </div>
                    <div className="vacuna-modal__campo">
                        <label htmlFor="vacuna-proxima">Próxima aplicación</label>
                        <UIInput
                            id="vacuna-proxima"
                            className="vacuna-modal__control-sin-label"
                            label=""
                            type="date"
                            name="proximaAplicacion"
                            value={registro.proximaAplicacion}
                            onChange={(value) => updateField("proximaAplicacion", value)}
                        />
                    </div>
                </div>
            </section>

            <section className="vacuna-modal__seccion" aria-labelledby="vacuna-vet-heading">
                <h4 id="vacuna-vet-heading">Información veterinaria</h4>
                <div className="vacuna-modal__campos">
                    <UIInput
                        id="vacuna-clinica"
                        label="Clínica"
                        name="clinica"
                        value={registro.clinica}
                        onChange={(value) => updateField("clinica", value)}
                    />
                    <UIInput
                        id="vacuna-vet"
                        label="Veterinario"
                        name="veterinario"
                        value={registro.veterinario}
                        onChange={(value) => updateField("veterinario", value)}
                    />
                    <UIInput
                        id="vacuna-lote"
                        label="Lote (opcional)"
                        name="lote"
                        value={registro.lote}
                        onChange={(value) => updateField("lote", value)}
                    />
                </div>
            </section>

            <div className="vacuna-modal__certificado">
                <label htmlFor="vacuna-certificado">Adjuntar certificado de vacuna</label>
                <input
                    id="vacuna-certificado"
                    name="certificado"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                />
                <p>Selecciona un archivo PDF, JPG o PNG. El archivo permanece en este dispositivo.</p>
            </div>
        </ModalClinicaVet>
    );
}