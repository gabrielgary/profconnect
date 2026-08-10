import { IsEmail, IsNotEmpty } from 'class-validator';

export class UpdatePasswordUserDto {
  @IsNotEmpty({ message: 'O email é um campo obrigatorio' })
  @IsEmail({}, { message: 'Email inválidio' })
  user_email!: string;
  @IsNotEmpty({ message: 'A palavra passe é um campo obrigatorio' })
  user_password!: string;
  @IsNotEmpty({ message: 'A palavra passe é um campo obrigatorio' })
  user_password_new!: string;
}
