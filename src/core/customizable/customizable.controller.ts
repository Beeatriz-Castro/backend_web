import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  Get,
  Query,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CreateCustomizableUseCase } from './use-cases/create-customizable.use-case';
import { CreateCustomizableDto } from './dtos/create-customizable.dto';
import { ListCustomizablesUseCase } from './use-cases/list-customizables.use-case';
import { UpdateCustomizableUseCase } from './use-cases/update-customizable.use-case';
import { UpdateCustomizableDto } from './dtos/update-customizable.dto';
import { DeleteCustomizableUseCase } from './use-cases/delete-customizable.use-case';
import { ToggleCustomizableStatusUseCase } from './use-cases/toggle-customizable-status.use-case';
import { ListCategoriesUseCase } from './use-cases/list-categories.use-case';
import { ListSizesUseCase } from './use-cases/list-sizes.use-case';
import { ListColorsUseCase } from './use-cases/list-colors.use-case';
import { CreateColorUseCase } from './use-cases/create-color.use-case';
import { CreateCategoryUseCase } from './use-cases/create-category.use-case';

@Controller('produtos-personalizaveis')
export class CustomizablesController {
  constructor(
    private readonly createCustomizableUseCase: CreateCustomizableUseCase,
    private readonly listCustomizablesUseCase: ListCustomizablesUseCase,
    private readonly updateCustomizableUseCase: UpdateCustomizableUseCase,
    private readonly deleteCustomizableUseCase: DeleteCustomizableUseCase,
    private readonly toggleCustomizableStatusUseCase: ToggleCustomizableStatusUseCase,
    private readonly listCategoriesUseCase: ListCategoriesUseCase,
    private readonly listSizesUseCase: ListSizesUseCase,
    private readonly listColorsUseCase: ListColorsUseCase,
    private readonly createColorUseCase: CreateColorUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
  ) {}

  @Get()
  async list(
    @Query('search') search?: string,
    @Query('categoriaId') categoriaIdRaw?: string,
    @Query('ativo') ativoRaw?: string,
    @Query('precoMin') precoMinRaw?: string,
    @Query('precoMax') precoMaxRaw?: string,
    @Query('tamanhoSiglas') tamanhoSiglasRaw?: string,
  ) {
    let categoriaId: number | undefined = undefined;
    let ativo: boolean | undefined = undefined;
    let precoMin: number | undefined = undefined;
    let precoMax: number | undefined = undefined;
    let tamanhoSiglas: string[] | undefined = undefined;

    if (categoriaIdRaw) {
      const parsed = parseInt(categoriaIdRaw, 10);
      if (!isNaN(parsed)) {
        categoriaId = parsed;
      }
    }

    if (ativoRaw !== undefined) {
      if (ativoRaw === 'true') {
        ativo = true;
      } else if (ativoRaw === 'false') {
        ativo = false;
      } else {
        throw new BadRequestException(
          'O parametro ativo deve ser true ou false.',
        );
      }
    }

    if (precoMinRaw) {
      const parsed = parseFloat(precoMinRaw);
      if (!isNaN(parsed)) {
        precoMin = parsed;
      }
    }

    if (precoMaxRaw) {
      const parsed = parseFloat(precoMaxRaw);
      if (!isNaN(parsed)) {
        precoMax = parsed;
      }
    }

    if (tamanhoSiglasRaw) {
      try {
        const parsed = JSON.parse(tamanhoSiglasRaw);
        if (Array.isArray(parsed)) {
          tamanhoSiglas = parsed;
        }
      } catch {
        tamanhoSiglas = undefined;
      }
    }

    if (search && search.length > 200) {
      throw new BadRequestException(
        'O parâmetro search deve ter no máximo 200 caracteres.',
      );
    }

    return this.listCustomizablesUseCase.execute({
      search,
      categoriaId,
      ativo,
      precoMin,
      precoMax,
      tamanhoSiglas,
    });
  }

  @Get('categorias')
  async listCategories() {
    return this.listCategoriesUseCase.execute();
  }

  @Post('categorias')
  async createCategory(@Body('nome') nome: string) {
    if (!nome || nome.trim().length === 0) {
      throw new BadRequestException('O campo "nome" é obrigatório.');
    }
    return this.createCategoryUseCase.execute(nome.trim());
  }

  @Get('tamanhos')
  async listSizes() {
    return this.listSizesUseCase.execute();
  }

  @Get('cores')
  async listColors() {
    return this.listColorsUseCase.execute();
  }

  @Post('cores')
  async createColor(
    @Body('nome') nome: string,
    @Body('hexCode') hexCode: string,
  ) {
    if (!nome || nome.trim().length === 0) {
      throw new BadRequestException('O campo "nome" é obrigatório.');
    }
    if (!hexCode || !/^#[0-9A-Fa-f]{6}$/.test(hexCode)) {
      throw new BadRequestException(
        'O campo "hexCode" deve ser um código hex válido (ex: #FF0000).',
      );
    }
    return this.createColorUseCase.execute(nome.trim(), hexCode);
  }

  @Post()
  @UseInterceptors(
    FilesInterceptor('arquivos', 20, {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, cb) => {
          const uniqueName = `${Date.now()}${extname(file.originalname)}`;
          cb(null, uniqueName);
        },
      }),
    }),
  )
  async create(
    @UploadedFiles() arquivos: Array<Express.Multer.File>,
    @Body('dados') dadosRaw: string,
  ) {
    if (!dadosRaw) {
      throw new BadRequestException(
        'O campo "dados" com o JSON do produto é obrigatório.',
      );
    }

    let data: CreateCustomizableDto;
    try {
      data = JSON.parse(dadosRaw);
    } catch (error) {
      throw new BadRequestException('Formato JSON inválido no campo "dados".');
    }

    if (data.imagens && arquivos && arquivos.length > 0) {
      data.imagens = data.imagens.map((img) => {
        const uploadedFile = arquivos.find(
          (f) => f.originalname === img.idExternoStorage,
        );
        return {
          ...img,
          idExternoStorage: uploadedFile
            ? uploadedFile.filename
            : img.idExternoStorage,
        };
      });
    }

    return this.createCustomizableUseCase.execute(data);
  }

  @Patch(':id')
  @UseInterceptors(
    FilesInterceptor('arquivos', 20, {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, cb) => {
          const uniqueName = `${Date.now()}${extname(file.originalname)}`;
          cb(null, uniqueName);
        },
      }),
    }),
  )
  async update(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFiles() arquivos: Array<Express.Multer.File>,
    @Body('dados') dadosRaw: string,
  ) {
    if (!dadosRaw) {
      throw new BadRequestException(
        'O campo "dados" com o JSON do produto é obrigatório.',
      );
    }

    let data: UpdateCustomizableDto;
    try {
      data = JSON.parse(dadosRaw);
    } catch (error) {
      throw new BadRequestException('Formato JSON inválido no campo "dados".');
    }

    if (data.imagens && arquivos && arquivos.length > 0) {
      data.imagens = data.imagens.map((img) => {
        const uploadedFile = arquivos.find(
          (f) => f.originalname === img.idExternoStorage,
        );
        return {
          ...img,
          idExternoStorage: uploadedFile
            ? uploadedFile.filename
            : img.idExternoStorage,
        };
      });
    }

    return this.updateCustomizableUseCase.execute(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.deleteCustomizableUseCase.execute(id);
  }

  @Patch(':id/status')
  async toggleStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('ativo') ativo: boolean,
  ) {
    if (typeof ativo != 'boolean') {
      throw new BadRequestException(
        'O campo "ativo" deve ser um valor booleano (true ou false).',
      );
    }
    return this.toggleCustomizableStatusUseCase.execute(id, ativo);
  }
}