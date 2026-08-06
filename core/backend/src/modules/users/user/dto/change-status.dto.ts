import { IsEmail, IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { EUserStatus } from '../types/user-status';

export class ChangeUserStatusDto {
  @IsUUID()
  @IsNotEmpty({ message: 'O código do usuario é obrigatório' })
  user_code!: string;
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  user_email!: string;
  @IsNotEmpty({ message: 'Status é Obrigatorio' })
  @IsEnum(EUserStatus)
  user_status!: EUserStatus;
}
/*
codigo
email
status
*/
