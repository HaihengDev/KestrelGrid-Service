import { Module } from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {MongooseModule} from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>('MONGO_URI', 'mongodb://localhost:27017/'),
        dbName: configService.getOrThrow<string>('DB_NAME', 'krestel_grid_db'),
      })
    })
  ],
})
export class DatabaseModule {}
