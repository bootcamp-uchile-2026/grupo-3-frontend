 
import { useState } from "react";
import {
  IconBell,
} from "../../components/UIKit/UIIcons";
import { UIToggle } from "../../components/UIKit/UIToggle/UIToggle";
import { AccountSidebar } from "../../components/AccountSidebar";

type NotificationId =
  | "recompra-email"
  | "recompra-app"
  | "recompra-web"
  | "promociones-email"
  | "promociones-app"
  | "estado-email"
  | "estado-app"
  | "veterinaria-email"
  | "veterinaria-app"
  | "veterinaria-web"
  | "vacunas-email"
  | "vacunas-app"
  | "vacunas-web"
  | "consultas-email"
  | "consultas-app"
  | "consultas-web";

const initialPreferences: Record<NotificationId, boolean> = {
  "recompra-email": false,
  "recompra-app": false,
  "recompra-web": false,
  "promociones-email": true,
  "promociones-app": false,
  "estado-email": false,
  "estado-app": false,
  "veterinaria-email": true,
  "veterinaria-app": true,
  "veterinaria-web": true,
  "vacunas-email": true,
  "vacunas-app": true,
  "vacunas-web": true,
  "consultas-email": true,
  "consultas-app": true,
  "consultas-web": true,
};

type PreferenceRowProps = {
  id: NotificationId;
  label: string;
  checked: boolean;
  onChange: (id: NotificationId, checked: boolean) => void;
  highlighted?: boolean;
};

function PreferenceRow({
  id,
  label,
  checked,
  onChange,
  highlighted = false,
}: PreferenceRowProps) {
  return (
    <div
      className={[
        "configuracion-page__preference-row",
        highlighted ? "configuracion-page__preference-row--highlighted" : "",
      ].filter(Boolean).join(" ")}
    >
      <span className="configuracion-page__preference-label">{label}</span>
      <UIToggle
        ariaLabel={label}
        checked={checked}
        onChange={(nextChecked) => onChange(id, nextChecked)}
      />
    </div>
  );
}

export function Configuracion() {
  const [preferences, setPreferences] = useState(initialPreferences);

  const updatePreference = (id: NotificationId, checked: boolean) => {
    setPreferences((current) => ({ ...current, [id]: checked }));
  };

  return (
    <div className="configuracion-page">
      <div className="configuracion-page__layout">
        <AccountSidebar activeItem="notifications" />

        <section className="configuracion-page__content" aria-labelledby="configuracion-title">
          <header className="configuracion-page__header">
            <div className="configuracion-page__heading">
              <IconBell size={32} color="var(--primario-70-color)" aria-hidden="true" />
              <h1 id="configuracion-title">Notificaciones</h1>
            </div>
            <p className="configuracion-page__description">
              Personaliza cómo y cuándo quieres recibir notificaciones de PetLove.
              Activa o desactiva los avisos según tus preferencias y elige por qué medio
              deseas recibirlos: correo electrónico, aplicación móvil o página web.
            </p>
          </header>

          <div className="configuracion-page__body">
            <section className="configuracion-page__group configuracion-page__group--store" aria-labelledby="store-notifications">
              <h2 id="store-notifications">Notificaciones de la tienda</h2>
              <p className="configuracion-page__group-description">
                Recibe avisos sobre promociones personalizadas, recordatorios de recompra
                y actualizaciones sobre el estado de tus pedidos.
              </p>

              <div className="configuracion-page__preference-section">
                <h3>Recordatorios de recompra</h3>
                <div className="configuracion-page__preference-list configuracion-page__preference-list--recompra">
                  <PreferenceRow id="recompra-email" label="E-Mail" checked={preferences["recompra-email"]} onChange={updatePreference} highlighted />
                  <PreferenceRow id="recompra-app" label="Aplicación Móvil" checked={preferences["recompra-app"]} onChange={updatePreference} />
                  <PreferenceRow id="recompra-web" label="Página Web" checked={preferences["recompra-web"]} onChange={updatePreference} highlighted />
                </div>
              </div>

              <div className="configuracion-page__preference-section">
                <h3>Promociones personalizadas</h3>
                <div className="configuracion-page__preference-list">
                  <PreferenceRow id="promociones-email" label="E-Mail" checked={preferences["promociones-email"]} onChange={updatePreference} />
                  <PreferenceRow id="promociones-app" label="Aplicación Móvil" checked={preferences["promociones-app"]} onChange={updatePreference} />
                </div>
              </div>

              <div className="configuracion-page__preference-section">
                <h3>Estado del pedido</h3>
                <div className="configuracion-page__preference-list">
                  <PreferenceRow id="estado-email" label="E-Mail" checked={preferences["estado-email"]} onChange={updatePreference} />
                  <PreferenceRow id="estado-app" label="Aplicación Móvil" checked={preferences["estado-app"]} onChange={updatePreference} />
                </div>
              </div>
            </section>

            <section className="configuracion-page__group configuracion-page__group--pet" aria-labelledby="pet-notifications">
              <h2 id="pet-notifications">Recordatorios de tu mascota</h2>
              <p className="configuracion-page__group-description">
                Mantente al día con el cuidado de tus mascotas mediante recordatorios de
                sus próximas citas veterinarias y fechas de vacunación.
              </p>

              <div className="configuracion-page__preference-section">
                <h3>Horas veterinarias</h3>
                <div className="configuracion-page__preference-list">
                  <PreferenceRow id="veterinaria-email" label="E-Mail" checked={preferences["veterinaria-email"]} onChange={updatePreference} />
                  <PreferenceRow id="veterinaria-app" label="Aplicación Móvil" checked={preferences["veterinaria-app"]} onChange={updatePreference} />
                  <PreferenceRow id="veterinaria-web" label="Página Web" checked={preferences["veterinaria-web"]} onChange={updatePreference} />
                </div>
              </div>

              <div className="configuracion-page__preference-section">
                <h3>Recordatorio de vacunas</h3>
                <div className="configuracion-page__preference-list">
                  <PreferenceRow id="vacunas-email" label="E-Mail" checked={preferences["vacunas-email"]} onChange={updatePreference} />
                  <PreferenceRow id="vacunas-app" label="Aplicación Móvil" checked={preferences["vacunas-app"]} onChange={updatePreference} />
                  <PreferenceRow id="vacunas-web" label="Página Web" checked={preferences["vacunas-web"]} onChange={updatePreference} />
                </div>
              </div>

              <div className="configuracion-page__preference-section">
                <h3>Consultas anuales</h3>
                <div className="configuracion-page__preference-list">
                  <PreferenceRow id="consultas-email" label="E-Mail" checked={preferences["consultas-email"]} onChange={updatePreference} />
                  <PreferenceRow id="consultas-app" label="Aplicación Móvil" checked={preferences["consultas-app"]} onChange={updatePreference} />
                  <PreferenceRow id="consultas-web" label="Página Web" checked={preferences["consultas-web"]} onChange={updatePreference} />
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
