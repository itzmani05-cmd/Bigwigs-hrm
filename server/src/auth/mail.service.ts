import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    // No email provider is wired up yet; log the link so the flow is usable in dev.
    this.logger.log(`Password reset link for ${to}: ${resetUrl}`);
    return Promise.resolve();
  }
}
