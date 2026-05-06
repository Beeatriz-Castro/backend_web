import { Module } from '@nestjs/common';
import { EstampasController } from './estampas.controller';
import { CreateEstampaUseCase } from './create-estampa.use-case';
import { DeleteEstampaUseCase } from './delete-estampa.use-case';
import { ListEstampasUseCase } from './list-estampas.use-case';
import { ListEstilosUseCase } from './list-estilos.use-case';
import { PrismaService } from '../persistence/database/prisma.service';
import { DatabaseModule } from '../persistence/database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [EstampasController],
  providers: [
    CreateEstampaUseCase,
    DeleteEstampaUseCase,
    ListEstampasUseCase,
    ListEstilosUseCase,
    PrismaService,
  ],
})
export class EstampasModule {}
