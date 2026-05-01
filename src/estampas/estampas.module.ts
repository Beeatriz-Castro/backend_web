import { Module } from '@nestjs/common';
import { EstampasController } from './estampas.controller';
import { CreateEstampaUseCase } from './create-estampa.use-case';
import { DeleteEstampaUseCase } from './delete-estampa.use-case';
import { PrismaService } from '../prisma.service'; // Usamos '../' porque o PrismaService ficou na pasta raiz src/

@Module({
  controllers: [EstampasController],
  providers: [CreateEstampaUseCase, DeleteEstampaUseCase, PrismaService],
})
export class EstampasModule {}