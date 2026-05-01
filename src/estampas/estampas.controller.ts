import { Controller, Post, Body, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CreateEstampaUseCase } from './create-estampa.use-case.js';
import { DeleteEstampaUseCase } from './delete-estampa.use-case.js';
import { CreateEstampaDto } from './create-estampa.dto.js';

@Controller('estampas')
export class EstampasController {
  constructor(
    private readonly createEstampaUseCase: CreateEstampaUseCase,
    private readonly deleteEstampaUseCase: DeleteEstampaUseCase,
  ) {}

  @Post()
  create(@Body() createEstampaDto: CreateEstampaDto) {
    return this.createEstampaUseCase.execute(createEstampaDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteEstampaUseCase.execute(id);
  }
}