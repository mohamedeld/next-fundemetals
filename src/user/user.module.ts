import { Injectable, Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserServices } from './user.services';

@Injectable()
class DatabaseConnection {
  async connectToDB(): Promise<string> {
    return await Promise.resolve('Connected to Database');
  }
}

@Injectable()
class UserFactoryServices {
  getHabits() {
    return ['Reading', 'Writing', 'Coding'];
  }
}

@Module({
  controllers: [UserController],
  providers: [
    DatabaseConnection,
    UserServices,
    UserFactoryServices,
    {
      provide: 'USER_HABITS',
      useFactory: async (
        userFactoryService: UserFactoryServices,
        dbConnect: DatabaseConnection,
      ) => {
        console.log('DatabaseConnection', await dbConnect.connectToDB());
        console.log('UserFactoryServices', userFactoryService.getHabits());
        return userFactoryService.getHabits();
      },
      inject: [UserFactoryServices, DatabaseConnection],
    },
  ],
})
export class UserModule {}
