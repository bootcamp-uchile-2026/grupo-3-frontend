import { Link, useParams, useSearchParams } from "react-router-dom";
import { DatosMascota } from "../../components/DatosMascota/DatosMascota";
import { TabConsultas } from "../../components/TabConsultas/TabConsultas";
import { TabVacunas } from "../../components/TabVacunas/TabVacunas";
import { TabExamenes } from "../../components/TabExamenes/TabExamenes";
import { mascotasMock } from "../../data/mascotasMock";
import { IconArrowLeft } from "../../components/UIKit/UIIcons/IconArrowLeft";

const TABS = [
  { id: "vacunas", label: "Vacunas" },
  { id: "consultas", label: "Consultas" },
  { id: "examenes", label: "Exámenes" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function isTabId(value: string | null): value is TabId {
  return TABS.some(({ id }) => id === value);
}

export function HistorialMedico() {
  const { petId } = useParams<{ petId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTab = isTabId(searchParams.get("tab"))
    ? searchParams.get("tab")
    : "consultas";
  const mascota = petId
    ? mascotasMock.find((pet) => pet.id === petId)
    : mascotasMock[0];

  if (!mascota) {
    return (
      <section className="historial-medico historial-medico--no-encontrada">
        <h1>Mascota no encontrada</h1>
        <Link to="/mi-perfil/mascotas">Volver a Mis mascotas</Link>
      </section>
    );
  }

  const perfilPath = petId
    ? `/mi-perfil/perfil-mascota/${mascota.id}`
    : "/mi-perfil/perfil-mascota";

  return (
    <section className="historial-medico">
      <p className="historial-medico__aviso-demostracion" role="note">
        Esta vista contiene datos de demostración, incluida la mascota. No son registros clínicos
        reales ni corresponden a una cuenta; la integración del historial aún está pendiente.
      </p>
      <div className="historial-medico__layout">
        <aside className="historial-medico__mascota">
          <DatosMascota
            name={mascota.name}
            photo={mascota.photo}
            species={mascota.species}
            age={mascota.age}
            sex={mascota.sex}
          />
          <Link className="historial-medico__volver" to={perfilPath}>
            <IconArrowLeft size={20} aria-hidden="true" />
            Volver
          </Link>
        </aside>

        <div className="historial-medico__contenido">
          <h1>Historial Médico</h1>

          <div className="tabs-container">
            <div className="tab-buttons" role="tablist" aria-label="Historial médico">
              {TABS.map(({ id, label }) => (
                <button
                  key={id}
                  id={`historial-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={selectedTab === id}
                  aria-controls="historial-panel"
                  className={`tab-btn${selectedTab === id ? " active" : ""}`}
                  onClick={() => {
                    const nextParams = new URLSearchParams(searchParams);
                    nextParams.set("tab", id);
                    setSearchParams(nextParams);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              id="historial-panel"
              className={`tab-content active historial-medico__panel historial-medico__panel--${selectedTab}`}
              role="tabpanel"
              aria-labelledby={`historial-tab-${selectedTab}`}
            >
              {selectedTab === "consultas" && <TabConsultas />}
              {selectedTab === "vacunas" && <TabVacunas />}
              {selectedTab === "examenes" && <TabExamenes />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}