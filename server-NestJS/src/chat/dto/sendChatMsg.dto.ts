import { IsString, Min } from 'class-validator';

export class SendChatMsgDto {
  @IsString()
  @Min(1)
  message: string;
}
