// app/example/(auth)/_components/RegisterForm.tsx
'use client'
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "./register.dto";

export default function RegisterForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterDto>({
        resolver: classValidatorResolver(RegisterDto),
        defaultValues: { username: "", email: "" },
    });

    const onSubmit = async (data: RegisterDto) => {
        alert(`Registered ${data.username}`); // the call to your backend goes here
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-4 flex flex-col gap-2 max-w-sm">
            {/* Example 1 (done for you) */}
            <label htmlFor="username">Username</label>
            <input id="username" className="border p-2" {...register("username")} />
            {errors.username && <p className="text-red-600">{errors.username.message}</p>}

            {/* Example 2 (done for you) */}
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="border p-2" {...register("email")} />
            {errors.email && <p className="text-red-600">{errors.email.message}</p>}

            {/* TODO 1: phone */}
            {/* TODO 2: password */}
            {/* TODO 3: confirmPassword */}

            <button type="submit" disabled={isSubmitting} className="border p-2">Register</button>
        </form>
    );
}
