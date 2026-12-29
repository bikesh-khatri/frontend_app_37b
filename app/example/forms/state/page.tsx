// app/example/forms/state/page.tsx
'use client'
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

export default function Page() {
    console.log("useState form rendered"); // watch this while typing

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault(); // stop the full page reload

        const newErrors: { email?: string; password?: string } = {};
        if (!email.includes("@")) newErrors.email = "Enter a valid email";
        if (password.length < 8) newErrors.password = "Password needs 8+ characters";
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;
        alert(`Welcome ${email}`);
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="p-4 flex flex-col gap-2 max-w-sm">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={handleEmailChange} className="border p-2" />
            {errors.email && <p className="text-red-600">{errors.email}</p>}

            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password}
                onChange={(e) => setPassword(e.target.value)} className="border p-2" />
            {errors.password && <p className="text-red-600">{errors.password}</p>}

            <button type="submit" className="border p-2">Login</button>
        </form>
    );
}
