import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/users/user/user.module';
import { ProfileModule } from './modules/users/profile/profile.module';
import { DocumentModule } from './modules/users/document/document.module';
import { ServiceModule } from './modules/jobs/service/service.module';
import { CategoryModule } from './modules/jobs/category/category.module';
import { ProposalModule } from './modules/jobs/proposal/proposal.module';
import { MessageModule } from './modules/chats/message/message.module';
import { WalletModule } from './modules/payment/wallet/wallet.module';
import { TransactionModule } from './modules/payment/transaction/transaction.module';
import { AuditModule } from './modules/history/audit/audit.module';
import { LogModule } from './modules/history/log/log.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth/auth.module';
import dotenv from 'dotenv';
dotenv.config();
@Module({
  imports: [
    CategoryModule,
    UserModule,
    ProfileModule,
    DocumentModule,
    ServiceModule,
    ProposalModule,
    MessageModule,
    WalletModule,
    TransactionModule,
    AuditModule,
    LogModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST!,
      username: process.env.POSTGRES_USER!,
      password: process.env.POSTGRES_PASSWORD!,
      database: process.env.POSTGRES_DB!,
      port: Number(process.env.POSTGRES_PORT!),
      synchronize: true,
      logging: true,
      logger: 'file',
      autoLoadEntities: true,
      migrations: [__dirname + '/migrations/'],
      entities: [__dirname + 'src/**/*.entity.ts'],
    }),
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
