import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { IUserService } from './interfaces/user.service.interface';
import { IApiResponse } from 'src/shared/IApiResponse';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { hashPassword } from 'src/utils/Password.util';
@Injectable()
export class UserService implements IUserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}
  async register(createUser: CreateUserDto): Promise<IApiResponse<string>> {
    try {
      /**
       * verificar se existe
       * caso sim redirecionar para o login,
       * caso nao vamos para o login: primeira coisa vaidar o email, depois cadastrar
       * mandar codigo de verificação
       *
       *  */
      const user: User = new User();
      user.user_name = createUser.user_name;
      user.user_email = createUser.user_email;
      user.user_password = createUser.user_password;
      const is_registed = await this.userRepository.findOneBy({
        user_email: user.user_email,
      });
      if (is_registed) {
        /* redirection */
      }
      user.user_password = hashPassword(user.user_password);
      const result= await this.userRepository.save(user);
      
    } catch (error: any) {}
  }
}
