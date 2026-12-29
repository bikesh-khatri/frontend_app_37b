// app/example/forms/custom-hook/page.tsx
'use client'
import { useLoginForm } from "./_hooks/useLoginForm";

export default function Page() {
    console.log("custom hook form rendered"); // watch this while typing

    const { email, password, errors, handleEmailChange, handlePasswordChange, handleSubmit } = useLoginForm();

    return (
        <form onSubmit={handleSubmit} noValidate className="p-4 flex flex-col gap-2 max-w-sm">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={handleEmailChange} className="border p-2" />
            {errors.email && <p className="text-red-600">{errors.email}</p>}

            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={handlePasswordChange} className="border p-2" />
            {errors.password && <p className="text-red-600">{errors.password}</p>}

            <button type="submit" className="border p-2">Login</button>
        </form>
    );
}
