import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InjectQueue } from '@nestjs/bullmq';
import { Repository } from 'typeorm';
import { Queue } from 'bullmq';
import { Notification } from './notification.entity';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private repo: Repository<Notification>,

    @InjectQueue('notification-queue')
    private queue: Queue,
  ) {}

  async create(userId: number, message: string) {
    const notification = this.repo.create({ userId, message });
    await this.repo.save(notification);

    await this.queue.add(
      'send-notification',
      { id: notification.id },
      { attempts: 3 } // retry failed jobs
    );

    return notification;
  }
}
