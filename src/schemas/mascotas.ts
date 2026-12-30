import { z } from "zod";

const textoOpcionalNullable = z.string().nullish();

export const mascotaApiSchema = z.object({
  id: z.string().min(1),
  nombre: z.string(),
  especie: textoOpcionalNullable,
  raza: z.string(),
  fechaNacimiento: z.union([z.iso.date(), z.iso.datetime({ offset: true })]),
  edad: z.number().finite().nonnegative(),
  duenioId: z.string().min(1),
  peso: z.number().finite().nonnegative().nullish(),
  sexo: textoOpcionalNullable,
  foto: z.string().url().nullish(),
  alergias: z.array(z.string()).nullish(),
  enfermedadesExistentes: z.array(z.string()).nullish(),
  descripcionMascota: textoOpcionalNullable,
});

export const crearMascotaInputSchema = z.object({
  nombre: z.string().trim().min(1).max(50),
  raza: z.string().trim().min(1),
  fechaNacimiento: z.iso.date(),
  duenioId: z.string().trim().min(1),
  especie: z.string().trim().min(1).optional(),
  peso: z.number().finite().nonnegative().optional(),
  sexo: z.string().trim().min(1).optional(),
  foto: z.string().url().optional(),
  alergias: z.array(z.string()).optional(),
  enfermedadesExistentes: z.array(z.string()).optional(),
  descripcionMascota: z.string().optional(),
});

export type MascotaApi = z.infer<typeof mascotaApiSchema>;
export type CrearMascotaInput = z.infer<typeof crearMascotaInputSchema>;
