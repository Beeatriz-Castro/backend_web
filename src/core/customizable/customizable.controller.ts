import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  Get,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { CreateCustomizableUseCase } from './use-cases/create-customizable.use-case';
import { CreateCustomizableDto } from './dtos/create-customizable.dto';
import { ListCustomizablesUseCase } from './use-cases/list-customizables.use-case';
import { UpdateCustomizableUseCase } from './use-cases/update-customizable.use-case';
import { UpdateCustomizableDto } from './dtos/update-customizable.dto';

@Controller('produtos-personalizaveis')
export class CustomizablesController {
  constructor(
    private readonly createCustomizableUseCase: CreateCustomizableUseCase,
    private readonly listCustomizablesUseCase: ListCustomizablesUseCase,
    private readonly updateCustomizableUseCase: UpdateCustomizableUseCase
  ) {}

  @Get()
  async list() {
    return this.listCustomizablesUseCase.execute();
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
      throw new BadRequestException('O campo "dados" com o JSON do produto é obrigatório.');
    }

    let data: CreateCustomizableDto;
    try {
      data = JSON.parse(dadosRaw);
    } catch (error) {
      throw new BadRequestException('Formato JSON inválido no campo "dados".');
    }

    if (data.imagens && arquivos && arquivos.length > 0) {
      data.imagens = data.imagens.map((img) => {
        const uploadedFile = arquivos.find(f => f.originalname === img.idExternoStorage);
        return {
          ...img,
          idExternoStorage: uploadedFile ? uploadedFile.filename : img.idExternoStorage,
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
          const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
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
      throw new BadRequestException('O campo "dados" com o JSON do produto é obrigatório.');
    }

    let data: UpdateCustomizableDto;
    try {
      data = JSON.parse(dadosRaw);
    } catch (error) {
      throw new BadRequestException('Formato JSON inválido no campo "dados".');
    }

    if (data.imagens && arquivos && arquivos.length > 0) {
      data.imagens = data.imagens.map((img) => {
        const uploadedFile = arquivos.find(f => f.originalname === img.idExternoStorage);
        return {
          ...img,
          idExternoStorage: uploadedFile ? uploadedFile.filename : img.idExternoStorage,
        };
      });
    }

    return this.updateCustomizableUseCase.execute(id, data);
  }
}