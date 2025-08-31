'use client';

import { RegisterForm, registerSchema } from "@/app/lib/schemas";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ButtonVisibility } from "@/components/ui/button-visibility";

export default function Register() {

    const router = useRouter();
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { register, handleSubmit, formState: { errors, isSubmitting } } =
        useForm<RegisterForm>({
            resolver: zodResolver(registerSchema),
            shouldFocusError: true,
        });

    const onSubmit = handleSubmit(async (data) => {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const res = await response.json();
        if (response.ok) {
            toast.success('User Created Successfully');
            router.push('/auth/login')
        } else {
            toast.error(res.message, {
                style: {
                    color: 'red',
                    background: '#FFB8B8',
                    border: '1px solid red'
                },
            });
        }

    })

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <div className="rounded-2xl border border-slate-200 bg-white/90 shadow-xl backdrop-blur p-8">
                        <h1 className="text-2xl font-semibold text-slate-800 mb-6">
                            Register Page
                        </h1>

                        <form onSubmit={onSubmit} className="space-y-4 text-black">
                            <div>
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Name"
                                    autoComplete="name"
                                    {...register("name")}
                                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
                                  focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                                    ${errors?.name ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300"}`}
                                    aria-invalid={!!errors?.name}
                                    aria-describedby={errors?.name ? "name-error" : undefined}
                                />
                                {errors?.name && (
                                    <p id="name-error" className="mt-1 text-sm text-rose-600">
                                        {errors.name.message as string}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="username">Username</label>
                                <input
                                    type="text"
                                    id="username"
                                    placeholder="Username"
                                    autoComplete="username"
                                    {...register("username")}
                                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
                                  focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                                    ${errors?.username ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300"}`}
                                    aria-invalid={!!errors?.username}
                                    aria-describedby={errors?.username ? "username-error" : undefined}
                                />
                                {errors?.username && (
                                    <p id="username-error" className="mt-1 text-sm text-rose-600">
                                        {errors.username.message as string}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Email"
                                    autoComplete="email"
                                    {...register("email")}
                                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
                                  focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                                    ${errors?.email ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300"}`}
                                    aria-invalid={!!errors?.email}
                                    aria-describedby={errors?.email ? "email-error" : undefined}
                                />
                                {errors?.email && (
                                    <p id="email-error" className="mt-1 text-sm text-rose-600">
                                        {errors.email.message as string}
                                    </p>
                                )}
                            </div>

                            <div className="relative">
                                <label htmlFor="password">Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    placeholder="Password"
                                    autoComplete="new-password"
                                    {...register("password")}
                                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
                                  focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                                    ${errors?.password ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300"}`}
                                    aria-invalid={!!errors?.password}
                                    aria-describedby={errors?.password ? "password-error" : undefined}
                                />

                                <ButtonVisibility show={showPassword} setShow={setShowPassword} />

                                {errors?.password && (
                                    <p id="password-error" className="mt-1 text-sm text-rose-600">
                                        {errors.password.message as string}
                                    </p>
                                )}
                            </div>

                            <div className="relative">
                                <label htmlFor="confirmPassword">Confirm password</label>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    placeholder="Confirm Password"
                                    autoComplete="new-password"
                                    {...register("confirm-password")}
                                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition
                                    focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                                     ${errors?.["confirm-password"] ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300"}`}
                                    aria-invalid={!!errors?.["confirm-password"]}
                                    aria-describedby={errors?.["confirm-password"] ? "confirm-error" : undefined}
                                />

                                <ButtonVisibility show={showConfirmPassword} setShow={setShowConfirmPassword} />

                                {errors?.["confirm-password"] && (
                                    <p id="confirm-error" className="mt-1 text-sm text-rose-600">
                                        {errors["confirm-password"].message as string}
                                    </p>
                                )}
                            </div>


                            <button
                                type="submit"
                                className="w-full rounded-xl bg-indigo-600 text-white font-medium py-2.5 shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Loading..." : "Register"}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}