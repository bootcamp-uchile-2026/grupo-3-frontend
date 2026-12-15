import { Link } from "react-router-dom";
import {
  IconBell,
  IconCreditCard,
  IconDocument,
  IconHistory,
  IconLocation,
  IconLogOut,
  IconPaw,
  IconUser,
  type UIIconProps,
} from "../UIKit/UIIcons";

export type AccountSidebarItem =
  | "account"
  | "pets"
  | "orders"
  | "notifications"
  | "payment"
  | "prescriptions"
  | "addresses";

type AccountSidebarProps = {
  activeItem: AccountSidebarItem;
};

type SidebarItem = {
  id: AccountSidebarItem;
  label: string;
  icon: (props: UIIconProps) => React.JSX.Element;
  to?: string;
};

const sidebarItems: SidebarItem[] = [
  { id: "account", label: "Mi cuenta", icon: IconUser, to: "/mi-perfil/perfil-usuario" },
  { id: "pets", label: "Mis mascotas", icon: IconPaw, to: "/mi-perfil/perfil-mascota" },
  { id: "orders", label: "Mis pedidos", icon: IconHistory },
  { id: "notifications", label: "Notificaciones", icon: IconBell, to: "/mi-perfil/configuracion" },
  { id: "payment", label: "Métodos de pago", icon: IconCreditCard },
  { id: "prescriptions", label: "Mis recetas", icon: IconDocument },
  { id: "addresses", label: "Direcciones", icon: IconLocation },
];

export function AccountSidebar({ activeItem }: AccountSidebarProps) {
  return (
    <nav className="account-sidebar" aria-label="Opciones de mi cuenta">
      {sidebarItems.map(({ id, label, icon: Icon, to }) => {
        const active = id === activeItem;
        const content = (
          <>
            <Icon
              size={32}
              color="var(--primario-70-color)"
              aria-hidden="true"
            />
            <span>{label}</span>
          </>
        );

        return (
          <div
            key={id}
            className={[
              "account-sidebar__item",
              active ? "account-sidebar__item--active" : "",
            ].filter(Boolean).join(" ")}
          >
            {to ? (
              <Link to={to} aria-current={active ? "page" : undefined}>
                {content}
              </Link>
            ) : (
              <span aria-disabled="true">{content}</span>
            )}
          </div>
        );
      })}

      <div className="account-sidebar__item account-sidebar__item--logout">
        <span aria-disabled="true">
          <IconLogOut
            size={32}
            color="var(--primario-70-color)"
            aria-hidden="true"
          />
          <span>Cerrar sesión</span>
        </span>
      </div>
    </nav>
  );
}
