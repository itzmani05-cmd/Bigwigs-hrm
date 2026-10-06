import { Injectable, Logger } from '@nestjs/common';
import { createTransport, type Transporter } from 'nodemailer';

/**
 * Sends transactional email over SMTP. When SMTP_HOST isn't set (local dev),
 * nothing is sent and the message's link is logged instead so the flow stays
 * usable.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter | null | undefined;

  private getTransporter(): Transporter | null {
    if (this.transporter !== undefined) return this.transporter;
    const host = process.env.SMTP_HOST;
    if (!host) {
      this.transporter = null;
      return null;
    }
    const port = Number(process.env.SMTP_PORT ?? 587);
    this.transporter = createTransport({
      host,
      port,
      // Port 465 is implicit TLS; other ports upgrade with STARTTLS.
      secure: port === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
        : undefined,
    });
    return this.transporter;
  }

  async sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    const transporter = this.getTransporter();
    if (!transporter) {
      this.logger.log(
        `SMTP not configured; password reset link for ${to}: ${resetUrl}`,
      );
      return;
    }

    const appName = process.env.COMPANY_NAME || 'BigWigs';
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to,
        subject: `Reset your ${appName} password`,
        text: [
          'We received a request to reset your password.',
          '',
          `Open this link to choose a new one: ${resetUrl}`,
          '',
          "If you didn't ask for this, you can ignore this email.",
        ].join('\n'),
        html: `<p>We received a request to reset your password.</p>
<p><a href="${resetUrl}">Choose a new password</a></p>
<p>If you didn't ask for this, you can ignore this email.</p>`,
      });
    } catch (error) {
      // Don't reveal delivery problems to the requester (it would leak which
      // emails have accounts); log for the operator instead.
      this.logger.error(
        `Could not send password reset email to ${to}: ${String(error)}`,
      );
    }
  }
}
