"use client";
import { useForm } from 'react-hook-form';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { classValidatorResolver } from '@hookform/resolvers/class-validator';

export class FormData{
    @IsEmail({}, {message: "Invalid Email"})
    email: string="";
}
export default function Page() {
    const {
        register, // register input field
        handleSubmit, // handle form submission
        formState: { errors } // handle errors
    } = useForm<FormData>({
        resolver: classValidatorResolver(FormData) // use class-validator
    });
    const onSubmit = (data: FormData) => {
        console.log(data);
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="email" {...register("email")} className="m-2 border"/>
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                <button type="submit" className="m-2 border">Submit</button>
            </form>
        </div>
    );
}