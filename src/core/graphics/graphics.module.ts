import { Module } from '@nestjs/common';
import { EstampasController } from './graphics.controller';
import { CreateEstampaUseCase } from './use-cases/create-estampa.use-case';
import { DeleteEstampaUseCase } from './use-cases/delete-estampa.use-case';
import { ListEstampasUseCase } from './use-cases/list-estampas.use-case';
import { ListEstilosUseCase } from './use-cases/list-estilos.use-case';
import { DatabaseModule } from '../../persistence/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [EstampasController],
  providers: [
    CreateEstampaUseCase,
    DeleteEstampaUseCase,
    ListEstampasUseCase,
    ListEstilosUseCase,
  ],
})
export class EstampasModule {}
