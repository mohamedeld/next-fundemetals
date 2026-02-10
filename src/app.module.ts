import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { UserServices } from './user/user.services';

@Module({
  imports: [UserModule],
  controllers: [AppController],
  providers: [AppService, UserServices],
})
export class AppModule {}
