import NextAuth, { SessionStrategy } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import db from "@/app/lib/prisma"
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import bcrypt from "bcrypt"
import prisma from "@/app/lib/prisma";
import Github from "next-auth/providers/github";

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const GITHUB_CLIENTE_SECRET = process.env.GITHUB_CLIENTE_SECRET;

export const authOptions = {
    adapter: PrismaAdapter(prisma),
    session: {
        strategy: 'jwt' as SessionStrategy
    },
    providers: [
        GoogleProvider({
            name: "google",
            clientId: GOOGLE_CLIENT_ID ?? '',
            clientSecret: GOOGLE_CLIENT_SECRET ?? '',
            allowDangerousEmailAccountLinking: true,
        }),
        Github({
            name: "github",
            clientId: GITHUB_CLIENT_ID ?? '',
            clientSecret: GITHUB_CLIENTE_SECRET ?? '',
            allowDangerousEmailAccountLinking: true,
            authorization: { params: { scope: "read:user user:email" } },
        }),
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

                const hasMatch = await bcrypt.compare(credentials?.password ?? '', userFound.password ?? '')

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
        signIn: "/auth/login",
    },
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }