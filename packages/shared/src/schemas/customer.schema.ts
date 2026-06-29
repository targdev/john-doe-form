import { z } from "zod";

export const RAINBOW_COLORS = [
  "vermelho",
  "laranja",
  "amarelo",
  "verde",
  "azul",
  "anil",
  "violeta",
] as const;

export const customerSchema = z.object({
  fullName: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  cpf: z.string().regex(/^\d{11}$/, "CPF deve conter exatamente 11 dígitos"),
  email: z.string().email("E-mail inválido"),
  favoriteColor: z.enum(RAINBOW_COLORS, {
    message: "Selecione uma cor válida do arco-íris",
  }),
  observations: z
    .string()
    .max(500, "Observações devem ter no máximo 500 caracteres")
    .optional(),
});

export type CustomerInput = z.infer<typeof customerSchema>;
