'use client'

import { signOut } from "next-auth/react";

export default function LogOut() {
    return (
        <button onClick={() => signOut({ callbackUrl: '/auth/login?bye=1' })}>
            Cerrar sesión
        </button>
    );
}