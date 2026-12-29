// app/example/forms/hook-form/page.tsx
'use client'
import { useForm } from "react-hook-form";

type LoginForm = { email: string; password: string };

export default function Page() {
    console.log("hook-form rendered"); // watch this while typing

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>({ defaultValues: { email: "", password: "" } });

    const onSubmit = (data: LoginForm) => {
        alert(`Welcome ${data.email}`);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-4 flex flex-col gap-2 max-w-sm">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="border p-2"
                {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                })} />
            {errors.email && <p className="text-red-600">{errors.email.message}</p>}

            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="border p-2"
                {...register("password", {
                    minLength: { value: 8, message: "Password needs 8+ characters" },
                    required: "Password is required",
                })} />
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}

            <button type="submit" className="border p-2">Login</button>
        </form>
    );
}
