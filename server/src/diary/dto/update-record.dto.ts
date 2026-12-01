import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateRecordDto {
  @IsString()
  @IsNotEmpty()
  content: string;
}
