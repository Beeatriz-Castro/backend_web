import { Module } from '@nestjs/common';
import { GraphicsController } from './graphics.controller';
import { CreateGraphicUseCase } from './use-cases/create-graphic.use-case';
import { DeleteGraphicUseCase } from './use-cases/delete-graphic.use-case';
import { ListGraphicsUseCase } from './use-cases/list-graphics.use-case';
import { ListStylesUseCase } from './use-cases/list-styles.use-case';
import { DatabaseModule } from '../../persistence/database/database.module';
import { UpdateGraphicUseCase } from './use-cases/update-graphic.use-case';

@Module({
  imports: [DatabaseModule],
  controllers: [GraphicsController],
  providers: [
    CreateGraphicUseCase,
    DeleteGraphicUseCase,
    ListGraphicsUseCase,
    ListStylesUseCase,
    UpdateGraphicUseCase,
  ],
})
export class GraphicsModule {}
