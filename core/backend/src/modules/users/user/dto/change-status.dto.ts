import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';
import { EUserStatus } from '../types/user-status';

export class ChangeUserStatusDto {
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
