import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateItemDto, UpdateItemDto } from './dto/create-item.dto';
import { ItemsService } from './items.service';
import { Item } from './interfaces/item.interface';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  async findAll(): Promise<Item[]> {
    return this.itemsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Item | null> {
    return this.itemsService.findOne(id);
  }

  @Post()
  create(@Body() createItem: CreateItemDto): Promise<Item | null> {
    return this.itemsService.create(createItem);
  }

  @Put(':id')
  async updateItem(
    @Param('id') id: string,
    @Body() updateItem: UpdateItemDto,
  ): Promise<Item | null> {
    return this.itemsService.update(id, updateItem);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<Item | null> {
    return this.itemsService.delete(id);
  }
}
