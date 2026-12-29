// app/example/(auth)/_components/match.decorator.ts
import { ValidateBy } from "class-validator";
import type { ValidationArguments, ValidationOptions } from "class-validator";

// Usage: @Match("password", { message: "Passwords do not match" })
export function Match(property: string, options?: ValidationOptions) {
    return ValidateBy({
        name: "match",
        validator: {
            validate: (value: unknown, args?: ValidationArguments) =>
                value === (args?.object as Record<string, unknown>)[property],
        },
    }, options);
}
