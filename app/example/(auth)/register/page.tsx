// app/example/(auth)/register/page.tsx
import RegisterForm from "../_components/RegisterForm";

export default function Page() {
    return (
        <main className="p-4">
            <h1 className="text-xl font-bold">Create your account</h1>
            <RegisterForm />
        </main>
    );
}
