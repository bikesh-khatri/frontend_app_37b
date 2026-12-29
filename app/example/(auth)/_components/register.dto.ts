// app/example/(auth)/_components/register.dto.ts
import { IsEmail, Length } from "class-validator";

export class RegisterDto {
    // Example 1 (done for you)
    @Length(3, 20, { message: "Username must be 3 to 20 characters" })
    username!: string;

    // Example 2 (done for you)
    @IsEmail({}, { message: "Enter a valid email" })
    email!: string;

    // TODO 1: phone - exactly 10 digits            (hint: @Matches)
    // TODO 2: password - at least 8 characters     (hint: @MinLength)
    // TODO 3: confirmPassword - must equal password (hint: @Match, copy it from the lesson)
}
