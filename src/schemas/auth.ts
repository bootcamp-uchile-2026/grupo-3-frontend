import { z } from "zod";

export const perfilAutenticadoSchema = z.object({
  sub: z.string().min(1),
  correoElectronico: z.email(),
  nombre: z.string(),
  apellidos: z.string(),
  rol: z.string(),
  iat: z.number().finite(),
  exp: z.number().finite(),
});

export type PerfilAutenticado = z.infer<typeof perfilAutenticadoSchema>;
