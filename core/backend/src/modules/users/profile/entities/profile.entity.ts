import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

//@Entity()
export class Profile {
  //@PrimaryGeneratedColumn('uuid')
  profile_code!: string;
  //@OneToOne(()=>User, (user)=>user.)
  user_code!: string;
  title_job!: string;
  bio!: string;
  average_rating!: string;
  open_to_work!: string;
  is_verificated!: string;
}
