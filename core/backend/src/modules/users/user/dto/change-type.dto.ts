import { IsEmail, IsEnum, IsNotEmpty, IsUUID } from 'class-validator';
import { EUserType } from '../types/user-type';

export class ChangeUserTypeDto {
  @IsUUID()
  @IsNotEmpty({ message: 'O código do usuario é obrigatório' })
  user_code!: string;
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  user_email!: string;
  @IsNotEmpty({ message: 'Profile é Obrigatorio' })
  @IsEnum(EUserType)
  user_status!: EUserType;
}
