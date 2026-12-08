import { IsEmail, IsString, IsStrongPassword } from "class-validator";

export class RegisterDto {
    @IsEmail()
    email: string

    @IsStrongPassword()
    password: string
}

export class LoginDto{
    @IsEmail()
    email: string

    @IsString()
    password: string
}