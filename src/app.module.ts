import { Module } from '@nestjs/common';
import { EstampasModule } from './estampas/estampas.module';
import { DatabaseModule } from './persistence/database/database.module';

@Module({
  imports: [DatabaseModule, EstampasModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
