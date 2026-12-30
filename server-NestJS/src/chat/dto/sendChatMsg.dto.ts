import { IsNotEmpty, IsString } from 'class-validator';

export class SendChatMsgDto {
  @IsString()
  @IsNotEmpty()
  message: string;
}
