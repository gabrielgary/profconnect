import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
} from 'class-validator';
export class CreateUserDto {
  @IsString({ message: 'O user name deve ser um texto' })
  @IsNotEmpty({ message: 'O user name é obrigatório' })
  @Length(3)
  user_name!: string;
  @IsEmail({}, { message: 'E-mail inválido' })
  @IsNotEmpty({ message: 'E-mail não pode estar vazio' })
  @IsString({ message: 'E-mail deve ser uma texto' })
  user_email!: string;
  @IsNotEmpty({ message: 'Senha não pode estar vazio' })
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message:
      'A senha deve conter ao menos uma letra maiúscula, uma minúscula e um número ou símbolo',
  })
  user_password!: string;
}
