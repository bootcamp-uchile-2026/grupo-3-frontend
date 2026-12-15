import { Link } from "react-router-dom";
import { AccountSidebar } from "../../components/AccountSidebar";

export function PerfilUsuario() {
  return (
    <>
      <div className="perfil-usuario-page">

          {/* MENÚ LATERAL */}
          <AccountSidebar activeItem="account" />

          {/* PERFIL */}
          <section className="contenido-perfil">

            <h1>Hola, Usuario!</h1>

            <div className="tarjetas-perfil">

              <a aria-disabled="true" className="tarjeta-perfil">
                <h2>Seguimiento de pedido</h2>
              </a>

              <Link
                to="/mi-perfil/perfil-mascota"
                className="tarjeta-perfil"
              >
                <h2>Mis mascotas</h2>
              </Link>

              <a aria-disabled="true" className="tarjeta-perfil">
                <h2>Historial de compras</h2>
              </a>

              <a aria-disabled="true" className="tarjeta-perfil">
                <h2>Direcciones</h2>
              </a>

            </div>

            <div className="opciones-agregar">

              <a aria-disabled="true" className="opcion-agregar">
                <p>Añade tu mascota</p>
              </a>

              <a aria-disabled="true" className="opcion-agregar">
                <p>Añade tu número de teléfono</p>
              </a>

              <a aria-disabled="true" className="opcion-agregar">
                <p>Añade nuevo método de pago</p>
              </a>

            </div>

          </section>
      </div>
    </>
  )
}
