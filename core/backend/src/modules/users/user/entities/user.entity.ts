import { Base } from 'src/modules/common/Base.entity';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { EUserStatus } from '../types/user-status';
import { EUserType } from '../types/user-type';
@Entity()
export class User extends Base {
  @PrimaryGeneratedColumn('uuid')
  user_code!: string;
  @Column({ type: 'varchar', length: 100, nullable: false })
  user_name!: string;
  @Column({ type: 'varchar', length: 200, unique: true, nullable: false })
  user_email!: string;
  @Column({ type: 'varchar', length: 20, nullable: true, unique: true })
  user_phone!: string;
  @Column({ type: 'text', nullable: false })
  user_password!: string;
  @Column({ type: 'text', nullable: false })
  user_avatar!: string;
  @Column({ type: 'enum', enum: EUserType, default: EUserType.CLIENT })
  user_type!: string;
  is_online!: string;
  @Column({ type: 'enum', enum: EUserStatus, default: EUserStatus.WAITING })
  status_user!: string;
}
