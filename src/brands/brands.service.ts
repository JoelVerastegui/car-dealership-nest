import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto.js';
import { UpdateBrandDto } from './dto/update-brand.dto.js';
import { Brand } from './entities/brand.entity.js';

@Injectable()
export class BrandsService {
  brands: Brand[] = [
    {
      id: crypto.randomUUID(),
      name: 'Toyota',
      createdAt: new Date().getTime(),
    },
  ];

  create(createBrandDto: CreateBrandDto) {
    const { name } = createBrandDto;

    const newBrand: Brand = {
      id: crypto.randomUUID(),
      name: name.toLocaleLowerCase(),
      createdAt: new Date().getTime(),
    };

    this.brands.push(newBrand);

    return newBrand;
  }

  findAll() {
    return this.brands;
  }

  findOne(id: string) {
    const brand = this.brands.find((b) => b.id === id);

    if (!brand) throw new NotFoundException();

    return brand;
  }

  update(id: string, updateBrandDto: UpdateBrandDto) {
    const brandDB = this.findOne(id);

    const updatedBrand = {
      ...brandDB,
      ...updateBrandDto,
      updatedAt: new Date().getTime(),
    };

    const updatedIndex = this.brands.findIndex((b) => b.id === id);

    this.brands.splice(updatedIndex, 1, updatedBrand);

    return updatedBrand;
  }

  remove(id: string) {
    this.findOne(id);

    this.brands = this.brands.filter((b) => b.id !== id);

    return { message: `Brand with id '${id}' removed.` };
  }

  fillBrandsWithSeedData(brands: Brand[]) {
    this.brands = brands;
  }
}
