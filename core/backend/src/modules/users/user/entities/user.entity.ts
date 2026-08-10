import { Base } from 'src/modules/common/Base.entitys';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { EUserStatus } from '../types/user-status';
import { EUserType } from '../types/user-type';
@Entity({ name: 'users' })
export class User {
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
  @Column({ type: 'text', nullable: true })
  user_avatar!: string;
  @Column({ type: 'enum', enum: EUserType, default: EUserType.CLIENT })
  user_type!: string;
  @Column({ type: 'boolean', default: false })
  is_online!: string;
  @Column({ type: 'enum', enum: EUserStatus, default: EUserStatus.WAITING })
  status_user!: string;
  @CreateDateColumn()
  created_at!: Date;
  @UpdateDateColumn()
  updated_at!: Date;
}
