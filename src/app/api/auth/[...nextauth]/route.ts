import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import db from "@/app/lib/prisma"
import bcrypt from "bcrypt"

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text", placeholder: "test@gmail.com" },
                password: { label: "password", "type": "password" }
            },
            async authorize(credentials, req) {
                const userFound = await db.user.findUnique({
                    where: {
                        email: credentials?.email
                    }
                });

                if (!userFound) return null;

                const hasMatch = await bcrypt.compare(credentials?.password ?? '', userFound.password)

                if (!hasMatch) return null;

                return {
                    id: userFound.id.toString(),
                    name: userFound.name,
                    email: userFound.email
                }

            }
        })
    ],
    pages: {
        signIn: "/auth/login"
    },
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }