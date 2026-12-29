// app/example/forms/class-validator/login.dto.ts
import { IsEmail, MinLength } from "class-validator";

export class LoginDto {
    @IsEmail({}, { message: "Enter a valid email" })
    email!: string;

    @MinLength(8, { message: "Password needs 8+ characters" })
    password!: string;
}
