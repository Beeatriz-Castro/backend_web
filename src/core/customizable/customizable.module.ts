import { Module } from '@nestjs/common';
import { CustomizablesController } from './customizable.controller';
import { CreateCustomizableUseCase } from './use-cases/create-customizable.use-case';
import { DatabaseModule } from '../../persistence/database/database.module';
import { ListCustomizablesUseCase } from './use-cases/list-customizables.use-case';
import { UpdateCustomizableUseCase } from './use-cases/update-customizable.use-case';
import { DeleteCustomizableUseCase } from './use-cases/delete-customizable.use-case';
import { ToggleCustomizableStatusUseCase } from './use-cases/toggle-customizable-status.use-case';
import { ListCategoriesUseCase } from './use-cases/list-categories.use-case';
import { ListSizesUseCase } from './use-cases/list-sizes.use-case';
import { ListColorsUseCase } from './use-cases/list-colors.use-case';
import { CreateColorUseCase } from './use-cases/create-color.use-case';
import { CreateCategoryUseCase } from './use-cases/create-category.use-case';

@Module({
  imports: [DatabaseModule],
  controllers: [CustomizablesController],
  providers: [
    CreateCustomizableUseCase,
    ListCustomizablesUseCase,
    UpdateCustomizableUseCase,
    DeleteCustomizableUseCase,
    ToggleCustomizableStatusUseCase,
    ListCategoriesUseCase,
    ListSizesUseCase,
    ListColorsUseCase,
    CreateColorUseCase,
    CreateCategoryUseCase,
  ],
})
export class CustomizablesModule {}
