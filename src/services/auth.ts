import { perfilAutenticadoSchema } from "../schemas/auth";
import { apiFetch } from "./apiClient";

export function obtenerPerfilAutenticado(signal?: AbortSignal) {
  return apiFetch("/auth/perfil", perfilAutenticadoSchema, {
    credentials: "include",
    signal,
  });
}
