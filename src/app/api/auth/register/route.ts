import { NextResponse } from "next/server";
import db from "@/app/lib/prisma";
import { RegisterForm, registerSchema } from "@/app/lib/schemas";
import { z } from "zod";
import bcrypt from "bcrypt"

export async function POST(request: Request) {
    try {
        const form: RegisterForm = await request.json();

        if (!form) return NextResponse.json({ error: "No data provided" }, { status: 400 });

        const result = registerSchema.safeParse(form);

        if (!result.success) {
            return NextResponse.json({ error: z.treeifyError(result.error) }, { status: 400 });
        }

        const userEmailFound = await db.user.findUnique({
            where: {
                email: form.email
            }
        });

        const userNameFound = await db.user.findUnique({
            where: {
                userName: form.username
            }
        });

        if (userEmailFound || userNameFound) {
            return NextResponse.json({ message: "User already exists." }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(form.password, 10);

        const newUser = await db.user.create(
            {
                data: {
                    name: form.name,
                    email: form.email,
                    userName: form.username,
                    password: hashedPassword
                }
            }
        )

        const { password: _, ...user } = newUser

        return NextResponse.json(user);
    } catch (error) {
        let errorMessage = "Unknown Failed.";
        if (error instanceof Error) {
          errorMessage = error.message;
        }
        return NextResponse.json({ message: errorMessage }, { status: 500 })
    }
}