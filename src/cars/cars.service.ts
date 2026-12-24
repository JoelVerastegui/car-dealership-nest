import { Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interfaces/car.interface.js';
import { CreateCarDto } from './dtos/create-car.dto.js';
import { UpdateCarDto } from './dtos/update-car.dto.js';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    {
      id: crypto.randomUUID(),
      brand: 'Toyota',
      model: 'Corolla',
    },
    {
      id: crypto.randomUUID(),
      brand: 'Honda',
      model: 'Civic',
    },
    {
      id: crypto.randomUUID(),
      brand: 'Jeep',
      model: 'Cherokee',
    },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const car = this.cars.find((c) => c.id === id);

    if (!car) {
      throw new NotFoundException(`Car with id '${id}' not found.`);
    }

    return car;
  }

  create(createCarDto: CreateCarDto) {
    const newCar: Car = {
      id: crypto.randomUUID(),
      ...createCarDto,
    };

    this.cars.push(newCar);

    return newCar;
  }

  update(id: string, updateCarDto: UpdateCarDto) {
    const carDB = this.findOneById(id);

    const updateIndex = this.cars.findIndex((c) => c.id === carDB.id);

    const updatedCar = { ...carDB, ...updateCarDto, id: carDB.id };

    this.cars.splice(updateIndex, 1, updatedCar);

    return updatedCar;
  }

  delete(id: string) {
    const carDB = this.findOneById(id);

    this.cars = this.cars.filter((c) => c.id !== id);

    return { message: 'Car removed successfully.' };
  }

  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }
}
