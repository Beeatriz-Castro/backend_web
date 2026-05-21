import { Module } from '@nestjs/common';
import { CustomizablesController } from './customizable.controller';
import { CreateCustomizableUseCase } from './use-cases/create-customizable.use-case';
import { DatabaseModule } from '../../persistence/database/database.module'; // Verifique se o caminho bate com a sua estrutura
import { ListCustomizablesUseCase } from './use-cases/list-customizables.use-case';
import { UpdateCustomizableUseCase } from './use-cases/update-customizable.use-case';
import { DeleteCustomizableUseCase } from './use-cases/delete-customizable.use-case';
import { ToggleCustomizableStatusUseCase } from './use-cases/toggle-customizable-status.use-case';

@Module({
  imports: [DatabaseModule],
  controllers: [CustomizablesController],
  providers: [
    CreateCustomizableUseCase,
    ListCustomizablesUseCase,
    UpdateCustomizableUseCase,
    DeleteCustomizableUseCase,
    ToggleCustomizableStatusUseCase,
  ],
})
export class CustomizablesModule {}
