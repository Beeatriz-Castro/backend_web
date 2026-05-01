import { Module } from '@nestjs/common';
import { EstampasModule } from './estampas/estampas.module';

@Module({
  imports: [EstampasModule],
  controllers: [],
  providers: [],
})
export class AppModule {}