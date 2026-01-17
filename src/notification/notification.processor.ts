import { Processor, WorkerHost } from '@nestjs/bullmq';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
import { NotificationGateway } from './notification.gateway';

@Processor('notification-queue')
export class NotificationProcessor extends WorkerHost {
  constructor(
    @InjectRepository(Notification)
    private repo: Repository<Notification>,
    private gateway: NotificationGateway,
  ) {
    super();
  }

  async process(job: any) {
    const notification = await this.repo.findOneBy({ id: job.data.id });
    if (!notification) return;

    this.gateway.sendNotification(
      notification.userId,
      notification.message,
    );

    notification.sent = true;
    await this.repo.save(notification);
  }
}
