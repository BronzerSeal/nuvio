import { IsString } from 'class-validator';

export class CreateBoarDto {
  @IsString()
  name: string;

  @IsString()
  companyId: string;
}
