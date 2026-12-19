import { Injectable } from '@nestjs/common';
import { Item } from './interfaces/item.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class ItemsService {
  constructor(@InjectModel('Item') private readonly itemModel: Model<Item>) {}

  async findAll(): Promise<Item[]> {
    return this.itemModel.find();
  }

  async findOne(id: string): Promise<Item | null> {
    return this.itemModel.findOne({ _id: id });
  }

  async create(payload: Item): Promise<Item | null> {
    const newItem = new this.itemModel(payload);
    return newItem.save();
  }

  async update(id: string, payload: Item): Promise<Item | null> {
    return this.itemModel.findByIdAndUpdate(id, payload, {
      new: true,
    });
  }

  async delete(id: string): Promise<Item | null> {
    return await this.itemModel.findByIdAndDelete({ _id: id });
  }
}
