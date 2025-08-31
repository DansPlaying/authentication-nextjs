import { z } from "zod";

const emailStructure = z.email("Email no válido").trim().toLowerCase().max(100, "Máximo 100 caracteres");
const passwordStructure = z.string().min(8, "Mínimo 8 caracteres").regex(/(?=.*[a-z])/, "Debe incluir una letra minúscula")
    .regex(/(?=.*[A-Z])/, "Debe incluir una letra mayúscula").regex(/(?=.*\d)/, "Debe incluir un número")
    .regex(/(?=.*[^\w\s])/, "Debe incluir un carácter especial");

const nameStructure= z.string().trim().min(2, "Tu nombre debe tener al menos 2 caracteres").max(80, "Máximo 80 caracteres")  
const userNameStructure = z.string().trim().min(3, "Mínimo 3 caracteres").max(30, "Máximo 30 caracteres")
            .regex(
                /^[a-zA-Z][a-zA-Z0-9._-]{2,29}$/,
                "Debe iniciar con letra y solo usar letras, números, punto, guion y guion bajo"
            )

export const registerSchema = z
    .object({
        name: nameStructure,
        username: userNameStructure,
        email: emailStructure,
        password: passwordStructure,
        ["confirm-password"]: z.string(),
    })
    .refine((data) => data.password === data["confirm-password"], {
        path: ["confirm-password"],
        message: "Las contraseñas no coinciden",
    });

export type RegisterForm = z.infer<typeof registerSchema>;

export const loginSchema = registerSchema.pick({ email: true, password: true });

export type LoginForm = z.infer<typeof loginSchema>;
