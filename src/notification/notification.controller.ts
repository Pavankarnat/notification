import { Controller, Post, Body } from '@nestjs/common';
import { NotificationService } from './notification.service';

@Controller('notifications')
export class NotificationController {
  constructor(private service: NotificationService) {}

  @Post()
  send(@Body() body: { userId: number; message: string }) {
    return this.service.create(body.userId, body.message);
  }
}
