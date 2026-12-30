import { z } from "zod";
import {
  crearMascotaInputSchema,
  mascotaApiSchema,
  type CrearMascotaInput,
} from "../schemas/mascotas";
import { apiFetch, ApiError } from "./apiClient";

const idSchema = z.string().trim().min(1);

function validarId(id: string, mensaje: string): string {
  const resultado = idSchema.safeParse(id);
  if (!resultado.success) {
    throw new ApiError(mensaje, 400);
  }
  return encodeURIComponent(resultado.data);
}

export function obtenerMascotasDelDuenio(duenioId: string, signal?: AbortSignal) {
  const id = validarId(duenioId, "Falta un identificador válido del dueño.");
  return apiFetch(`/usuarios/mascotas/duenio/${id}`, z.array(mascotaApiSchema), {
    credentials: "include",
    signal,
  });
}

export function obtenerMascota(id: string, signal?: AbortSignal) {
  const mascotaId = validarId(id, "Falta un identificador válido de mascota.");
  return apiFetch(`/usuarios/mascotas/${mascotaId}`, mascotaApiSchema, {
    credentials: "include",
    signal,
  });
}

export async function crearMascota(datos: CrearMascotaInput) {
  const resultado = crearMascotaInputSchema.safeParse(datos);
  if (!resultado.success) {
    throw new ApiError("Revisa los datos obligatorios y el formato de la mascota.", 400);
  }

  return apiFetch("/usuarios/mascotas", mascotaApiSchema, {
    method: "POST",
    body: JSON.stringify(resultado.data),
    credentials: "include",
  });
}
