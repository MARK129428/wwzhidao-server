import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength } from "class-validator";

export class RegisterDto {
    @IsString()
    @MinLength(3)
    @ApiProperty({description: '用户名'})
    username: string;

    @IsEmail()
    @ApiProperty({description: '邮箱'})
    email: string

    @IsString()
    @MinLength(6)
    @ApiProperty({description: '密码'})
    password: string
}