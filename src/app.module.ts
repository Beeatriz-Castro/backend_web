import { Module } from '@nestjs/common';
import { DatabaseModule } from './persistence/database/database.module';
import { GraphicsModule } from './core/graphics/graphics.module';
// import { StorageModule } from './storage/storage.module';
import { ConfigModule } from './config/config.module';
import { CustomizablesModule } from './core/customizable/customizable.module';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    // StorageModule,
    GraphicsModule,
    CustomizablesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
