import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  Query,
  Patch,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CreateEstampaUseCase } from './use-cases/create-estampa.use-case';
import { DeleteEstampaUseCase } from './use-cases/delete-estampa.use-case';
import { ListEstampasUseCase } from './use-cases/list-estampas.use-case';
import { ListEstilosUseCase } from './use-cases/list-estilos.use-case';
import type { UpdateEstampaDto } from './dtos/update-estampa.dto';
import { UpdateEstampaUseCase } from './use-cases/update-estampa.use-case';

@Controller('estampas')
export class EstampasController {
  constructor(
    private readonly createEstampaUseCase: CreateEstampaUseCase,
    private readonly deleteEstampaUseCase: DeleteEstampaUseCase,
    private readonly listEstampasUseCase: ListEstampasUseCase,
    private readonly listEstilosUseCase: ListEstilosUseCase,
    private readonly updateEstampaUseCase: UpdateEstampaUseCase,
  ) {}

  @Get()
  list(
    @Query('search') search?: string,
    @Query('estiloIds') estiloIdsRaw?: string,
  ) {
    let estiloIds: number[] | undefined = undefined;
    if (estiloIdsRaw) {
      try {
        estiloIds = JSON.parse(estiloIdsRaw);
        if (!Array.isArray(estiloIds)) estiloIds = undefined;
        else estiloIds = estiloIds.map(Number).filter((id) => !isNaN(id));
      } catch {
        estiloIds = undefined;
      }
    }
    if (search && search.length > 200) {
      throw new Error('search param max length is 200');
    }
    return this.listEstampasUseCase.execute({ search, estiloIds });
  }

  @Get('estilos')
  listEstilos() {
    return this.listEstilosUseCase.execute();
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, cb) => {
          const uniqueName = `${Date.now()}${extname(file.originalname)}`;
          cb(null, uniqueName);
        },
      }),
    }),
  )
  create(
    @UploadedFile() file: Express.Multer.File,
    @Body('nome') nome: string,
    @Body('estilosNomes') estilosNomesRaw: string,
  ) {
    const estilosNomes: string[] = JSON.parse(estilosNomesRaw);

    return this.createEstampaUseCase.execute({
      nome,
      idExternoStorage: file.filename,
      estilosNomes,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEstampaDto: UpdateEstampaDto,
  ) {
    return this.updateEstampaUseCase.execute(id, updateEstampaDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteEstampaUseCase.execute(id);
  }
}
