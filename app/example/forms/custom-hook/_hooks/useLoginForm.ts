// app/example/forms/custom-hook/_hooks/useLoginForm.ts
import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

type Errors = { email?: string; password?: string };

export const useLoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<Errors>({});

    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }

    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    }

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault(); // stop the full page reload

        const newErrors: Errors = {};
        if (!email.includes("@")) newErrors.email = "Enter a valid email";
        if (password.length < 8) newErrors.password = "Password needs 8+ characters";
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;
        alert(`Welcome ${email}`);
    }

    // return only what the page needs
    return { email, password, errors, handleEmailChange, handlePasswordChange, handleSubmit };
}
