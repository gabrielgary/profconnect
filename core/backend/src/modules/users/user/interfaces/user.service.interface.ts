import { IApiResponse } from 'src/shared/IApiResponse';
import { CreateUserDto } from '../dto/create-user.dto';
import { type IPagination } from 'src/shared/IPagination';
import { ChangeUserStatusDto } from '../dto/change-status.dto';
import { ChangeUserTypeDto } from '../dto/change-type.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { IPaginationResponse } from 'src/shared/IPaginationResponse';
import { ResponseUserDto } from '../dto/response-user.dto';
import { UpdatePasswordUserDto } from '../dto/update-password.dto';
import { User } from '../entities/user.entity';

export interface IUserService {
  register(createUser: CreateUserDto): Promise<IApiResponse<string>>;
  list(
    pagination: IPagination,
  ): Promise<IApiResponse<IPaginationResponse<Array<ResponseUserDto>>>>;
  findOne(username: string): Promise<IApiResponse<ResponseUserDto | null>>;
  changeStatus(
    changeUserStatus: ChangeUserStatusDto,
  ): Promise<IApiResponse<string>>;
  changeType(changeUserType: ChangeUserTypeDto): Promise<IApiResponse<string>>;
  updateUser(
    updateUser: UpdateUserDto,
    user_code: string,
  ): Promise<IApiResponse<string>>;
  updatepassword(
    updatePasswordUser: UpdatePasswordUserDto,
  ): Promise<IApiResponse<string>>;
  verifyPassword(
    verifyPasswordUser: UpdatePasswordUserDto,
  ): Promise<{ user: User; is_equal: boolean }>;
}
