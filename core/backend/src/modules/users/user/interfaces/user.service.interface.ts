import { IApiResponse } from 'src/shared/IApiResponse';
import { CreateUserDto } from '../dto/create-user.dto';
import { type IPagination } from 'src/shared/IPagination';
import { ChangeUserStatusDto } from '../dto/change-status.dto';
import { ChangeUserTypeDto } from '../dto/change-type.dto';
import { UpdateUserDto } from '../dto/update-user.dto';

export interface IUserService {
  register(createUser: CreateUserDto): Promise<IApiResponse<string>>;
  list(
    pagination: IPagination<'user_email', 'ASC'>,
  ): Promise<IApiResponse<string>>;
  findOne(username: string): Promise<IApiResponse<string>>;
  changeStatus(
    changeUserStatus: ChangeUserStatusDto,
  ): Promise<IApiResponse<string>>;
  changeType(changeUserType: ChangeUserTypeDto): Promise<IApiResponse<string>>;
  updateUser(updateUser: UpdateUserDto): Promise<IApiResponse<string>>;
  updatepassword(): Promise<IApiResponse<string>>;
  verifyPassword(): Promise<IApiResponse<string>>;
}
