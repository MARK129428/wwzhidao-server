import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginDto {
    @IsEmail()
    @ApiProperty({ description: '邮箱' })
    email: string

    @IsNotEmpty()
    @MinLength(6)
    @ApiProperty({ description: '密码' })
    password: string
}