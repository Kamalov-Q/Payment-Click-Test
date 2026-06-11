import { IsString, MinLength } from 'class-validator';
export class RegisterDto {
    @IsString()
    fullName: string;

    @IsString()
    phoneNumber: string;

    @MinLength(6)
    password: string;
}