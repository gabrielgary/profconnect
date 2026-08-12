import { IApiResponse } from 'src/shared/IApiResponse';
import type { IPagination } from 'src/shared/IPagination';
import { IPaginationResponse } from 'src/shared/IPaginationResponse';
import { ResponseUserDto } from '../../user/dto/response-user.dto';
import { CreateUserDto } from '../../user/dto/create-user.dto';

export interface IDocumentService {
  register(createUser: CreateUserDto): Promise<IApiResponse<string>>;
  list(
    pagination: IPagination,
  ): Promise<IApiResponse<IPaginationResponse<ResponseUserDto>>>;
  findOne();
} 
