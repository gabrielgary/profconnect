import { Exclude, Expose } from 'class-transformer';
@Exclude()
export class UpdateUserDto {
  @Expose()
  user_email?: string | undefined;
  @Expose()
  user_name?: string | undefined;
}
