import {
  ConflictException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { IApiResponse } from 'src/shared/IApiResponse';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { DataSource, Repository } from 'typeorm';
import { hashPassword, VerifyPassword } from 'src/utils/Password.util';
import { SanitizeXSS } from 'src/utils/SanitizeXSS.util';
import { IPagination } from 'src/shared/IPagination';
import { IPaginationResponse } from 'src/shared/IPaginationResponse';
import { ResponseUserDto } from './dto/response-user.dto';
import { IUserService } from './interfaces/user.service.interface';
import { ChangeUserStatusDto } from './dto/change-status.dto';
import { ChangeUserTypeDto } from './dto/change-type.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordUserDto } from './dto/update-password.dto';
@Injectable()
export class UserService implements IUserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}
  async register(createUser: CreateUserDto): Promise<IApiResponse<string>> {
    /**
     * verify if exists, case yes redirect to login , else  validar o email criptografar a senha criar, enviar email, retornar
     */
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    const user: User = new User();
    user.user_name = SanitizeXSS(createUser.user_name);
    user.user_email = SanitizeXSS(createUser.user_email);
    user.user_password = createUser.user_password;
    try {
      const exists = await this.userRepository.findOneBy({
        user_email: user.user_email,
      });
      if (exists) {
        /*return{
          data: user.user_email,
          status: HttpStatus.CONFLICT,
          message: 'User already exists',
          success: false,
        };*/
        throw new ConflictException('User already exists');
      } else {
        user.user_password = await hashPassword(user.user_password);

        const result = await this.userRepository.manager.save(user);
        await queryRunner.commitTransaction();
        return {
          data: result.user_code,
          status: HttpStatus.CREATED,
          message: 'User created Successfully',
          success: true,
        };
      }
    } catch (error: any) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException(error);
    } finally {
      await queryRunner.release();
    }
  }
  public async list(
    pagination: IPagination,
  ): Promise<IApiResponse<IPaginationResponse<Array<ResponseUserDto>>>> {
    const pagination_safe: IPagination = {
      limit: 100,
      offset: 0,
      orderBy: 'ASC',
      sortby: 'user_email',
      ...pagination,
    };
    try {
      const users = await this.userRepository
        .createQueryBuilder('users')
        .addOrderBy(pagination_safe.sortby!, pagination_safe.orderBy)
        .take(pagination_safe.limit)
        .skip(pagination_safe.offset)
        .getMany();
      const users_safe: ResponseUserDto[] = users.map(
        ({ user_password, ...user_safe }) => user_safe,
      );
      console.log(users_safe);
      return {
        data: {
          data: users_safe,
          limit: pagination_safe.limit!,
          offset: pagination_safe.offset!,
          orderBy: pagination_safe.orderBy!,
          sortby: pagination_safe.sortby!,
          total: users_safe.length,
        },
        status: HttpStatus.OK,
        success: true,
        message: 'All users listed',
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error);
    }
  }
  public async findOne(
    username: string,
  ): Promise<IApiResponse<ResponseUserDto | null>> {
    const user_name = SanitizeXSS(username);
    try {
      const exists = await this.userRepository.findOneBy({
        user_name: user_name,
      });
      if (!exists)
        return {
          data: null,
          message: ' User not found!',
          status: HttpStatus.NOT_FOUND,
          success: true,
        };
      const { user_password, ...user_safe } = exists;

      return {
        data: new ResponseUserDto(user_safe),
        message: ' User not found!',
        status: HttpStatus.NOT_FOUND,
        success: true,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(error);
      /*return {
        data: null,
        message: 'Internar Server Error',
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        success: false,
        error: error,
      };*/
    }
  }
  public async changeStatus(
    changeUserStatus: ChangeUserStatusDto,
  ): Promise<IApiResponse<string>> {
    try {
      changeUserStatus.user_email = SanitizeXSS(changeUserStatus.user_email);
      const user = await this.userRepository.findOneBy({
        user_email: changeUserStatus.user_email,
      });
      if (!user)
        throw new NotFoundException(
          `User with email ${changeUserStatus.user_email} not found`,
        );
      user.status_user = changeUserStatus.user_status;
      const result = await this.userRepository.update(user, {
        user_email: user.user_email,
      });
      return {
        data: `User Status updated Successfully`,
        status: HttpStatus.OK,
        success: true,
        message: 'Update Successfully',
      };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
  public async changeType(
    changeUserType: ChangeUserTypeDto,
  ): Promise<IApiResponse<string>> {
    try {
      changeUserType.user_email = SanitizeXSS(changeUserType.user_email);
      const user = await this.userRepository.findOneBy({
        user_email: changeUserType.user_email,
      });
      if (!user)
        throw new NotFoundException(
          `User with email ${changeUserType.user_email} not found`,
        );
      user.status_user = changeUserType.user_status;
      const _result = await this.userRepository.update(user, {
        user_email: user.user_email,
      });
      return {
        data: `User Type updated Successfully`,
        status: HttpStatus.OK,
        success: true,
        message: 'Update Successfully',
      };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
  public async updateUser(
    updateUser: UpdateUserDto,
    user_code: string,
  ): Promise<IApiResponse<string>> {
    try {
      updateUser.user_email = SanitizeXSS(updateUser.user_email!);
      updateUser.user_name = SanitizeXSS(updateUser.user_name!);
      const user = await this.userRepository.findOneBy({
        user_code: user_code,
      });
      if (!user)
        throw new NotFoundException(
          `User with email ${updateUser.user_email} not found`,
        );
      user.user_name = updateUser.user_name;
      user.user_email = updateUser.user_email;
      const _result = await this.userRepository.update(user, {
        user_code: user.user_code,
      });
      return {
        data: `User  updated Successfully`,
        status: HttpStatus.OK,
        success: true,
        message: 'Update Successfully',
      };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
  public async verifyPassword(
    updatePasswordUser: UpdatePasswordUserDto,
  ): Promise<{ user: User; is_equal: boolean }> {
    try {
      updatePasswordUser.user_email = SanitizeXSS(
        updatePasswordUser.user_email,
      );
      const user = await this.userRepository.findOneBy({
        user_email: updatePasswordUser.user_email,
      });
      if (!user)
        throw new NotFoundException(
          `User ${updatePasswordUser.user_email} not found`,
        );
      const is_equal = await VerifyPassword(
        updatePasswordUser.user_password,
        user.user_password,
      );
      return { user, is_equal };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
  public async updatepassword(
    updatePasswordUser: UpdatePasswordUserDto,
  ): Promise<IApiResponse<string>> {
    try {
      updatePasswordUser.user_email = SanitizeXSS(
        updatePasswordUser.user_email,
      );
      const { user, is_equal } = await this.verifyPassword(updatePasswordUser);
      if (!is_equal) throw new UnauthorizedException('Password Wrong');
      user.user_password = updatePasswordUser.user_password_new;
      const _result = await this.userRepository.update(user, {
        user_email: user.user_email,
      });
      return {
        data: 'Update successfully',
        status: HttpStatus.OK,
        success: true,
        message: 'Password updated',
      };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
