import { Module } from '@nestjs/common';
import { DatabaseModule } from './persistence/database/database.module';
import { EstampasModule } from './core/graphics/graphics.module';
// import { StorageModule } from './storage/storage.module';
// import { ConfigModule } from './config/config.module';

@Module({
  imports: [
    // ConfigModule,
    DatabaseModule,
    // StorageModule,
    EstampasModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
