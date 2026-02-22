import {  IsNotEmpty, IsString, IsEmail, IsNumber } from "class-validator"

export class CreateUserDTO {
    @IsString()
    @IsNotEmpty()
    name:string;
    @IsNotEmpty()
    @IsNumber()
    age:number;
    @IsString()
    @IsNotEmpty()
    username:string;
}
