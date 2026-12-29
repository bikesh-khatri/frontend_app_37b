// app/example/forms/class-validator/page.tsx
'use client'
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "./login.dto";

export default function Page() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginDto>({
        resolver: classValidatorResolver(LoginDto), // the rules live in the DTO now
        defaultValues: { email: "", password: "" },
    });

    const onSubmit = (data: LoginDto) => {
        alert(`Welcome ${data.email}`);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-4 flex flex-col gap-2 max-w-sm">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="border p-2" {...register("email")} />
            {errors.email && <p className="text-red-600">{errors.email.message}</p>}

            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="border p-2" {...register("password")} />
            {errors.password && <p className="text-red-600">{errors.password.message}</p>}

            <button type="submit" className="border p-2">Login</button>
        </form>
    );
}
