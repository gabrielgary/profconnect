import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Patch,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { IPagination } from 'src/shared/IPagination';
import { UpdateUserDto } from './dto/update-user.dto';
import { ChangeUserStatusDto } from './dto/change-status.dto';
import { ChangeUserTypeDto } from './dto/change-type.dto';
import { UpdatePasswordUserDto } from './dto/update-password.dto';
import { ApiSecurity } from '@nestjs/swagger';

@ApiSecurity('basic')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.register(createUserDto);
  }
  @Patch('/:user_code')
  update(@Body() updateUserDto: UpdateUserDto, @Param() user_code: string) {
    return this.userService.updateUser(updateUserDto, user_code);
  }
  @Patch('/change-status')
  changeStatus(@Body() changeUserStatus: ChangeUserStatusDto) {
    return this.userService.changeStatus(changeUserStatus);
  }
  @Patch('/change-type')
  chanageType(@Body() changeUserType: ChangeUserTypeDto) {
    return this.userService.changeType(changeUserType);
  }
  @Patch('/change-pasword')
  changePassword(@Body() updatePasswordUserDto: UpdatePasswordUserDto) {
    return this.userService.updatepassword(updatePasswordUserDto);
  }
  @Get()
  findAll(@Query() pagination: IPagination) {
    return this.userService.list(pagination);
  }

  @Get(':user_name')
  findOne(@Param('user_name') user_name: string) {
    return this.userService.findOne(user_name);
  }
}
