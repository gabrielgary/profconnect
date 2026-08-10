import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class ResponseUserDto {
  @Expose()
  user_code!: string;

  @Expose()
  is_online!: string;

  @Expose()
  created_at!: Date;

  @Expose()
  status_user!: string;

  @Expose()
  user_avatar!: string;

  @Expose()
  user_email!: string;

  @Expose()
  user_name!: string;

  @Expose()
  user_phone!: string;

  @Expose()
  user_type!: string;
  constructor(partial: Partial<ResponseUserDto>) {
    Object.assign(this, partial);
  }
}
