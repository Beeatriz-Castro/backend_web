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
import { CreateGraphicUseCase } from './use-cases/create-graphic.use-case';
import { DeleteGraphicUseCase } from './use-cases/delete-graphic.use-case';
import { ListGraphicsUseCase } from './use-cases/list-graphics.use-case';
import { ListStylesUseCase } from './use-cases/list-styles.use-case';
import type { UpdateGraphicDto } from './dtos/update-graphic.dto';
import { UpdateGraphicUseCase } from './use-cases/update-graphic.use-case';

@Controller('estampas')
export class GraphicsController {
  constructor(
    private readonly createGraphicUseCase: CreateGraphicUseCase,
    private readonly deleteGraphicUseCase: DeleteGraphicUseCase,
    private readonly listGraphicsUseCase: ListGraphicsUseCase,
    private readonly listStylesUseCase: ListStylesUseCase,
    private readonly updateGraphicUseCase: UpdateGraphicUseCase,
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
    return this.listGraphicsUseCase.execute({ search, estiloIds });
  }

  @Get('estilos')
  listStyles() {
    return this.listStylesUseCase.execute();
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

    return this.createGraphicUseCase.execute({
      nome,
      idExternoStorage: file.filename,
      estilosNomes,
    });
  }

  @Patch(':id')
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
  update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
  ) {
    const updateGraphicDto: UpdateGraphicDto = {
      nome: body.nome,
    };

    if (file) {
      updateGraphicDto.idExternoStorage = file.filename;
    }

    if (body.estilosNomes) {
      if (Array.isArray(body.estilosNomes)) {
        updateGraphicDto.estilosNomes = body.estilosNomes;
      } else {
        try {
          const parsed = JSON.parse(body.estilosNomes);
          updateGraphicDto.estilosNomes = Array.isArray(parsed)
            ? parsed
            : [body.estilosNomes];
        } catch {
          updateGraphicDto.estilosNomes = [body.estilosNomes];
        }
      }
    }

    return this.updateGraphicUseCase.execute(id, updateGraphicDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteGraphicUseCase.execute(id);
  }
}
