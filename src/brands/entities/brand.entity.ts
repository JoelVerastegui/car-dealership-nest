import { IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class Brand {
  @IsString()
  @IsUUID()
  id: string;

  @IsString()
  name: string;

  @IsNumber()
  createdAt: number;

  @IsNumber()
  @IsOptional()
  updatedAt?: number;
}
