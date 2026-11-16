import { Injectable, Logger } from '@nestjs/common';
import { createTransport, type Transporter } from 'nodemailer';

export interface NotificationEmailOptions {
  /** Subject prefix, e.g. "Action required". */
  category?: string;
  /** One sentence that says why the person is getting this. */
  intro?: string;
  /** Button label. */
  cta?: string;
  note?: string;
}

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

  /**
   * Review mode: when MAIL_REDIRECT_TO is set, every email goes to that one
   * address instead of the real recipient (content and format are unchanged;
   * the intended recipient is kept in an X-Original-To header). Leave it
   * unset in production.
   */
  private recipient(to: string): {
    to: string;
    headers?: Record<string, string>;
  } {
    const redirect = process.env.MAIL_REDIRECT_TO?.trim();
    return redirect
      ? { to: redirect, headers: { 'X-Original-To': to } }
      : { to };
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
    const { text, html } = renderEmail(appName, {
      heading: 'Reset your password',
      paragraphs: [
        `We received a request to reset the password for your ${appName} account.`,
        'Use the button below to choose a new password. For your security, this link expires in 30 minutes and can be used only once.',
      ],
      cta: { label: 'Reset password', url: resetUrl },
      note: "If you didn't request a password reset, you can safely ignore this email. Your password will not change.",
    });
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        ...this.recipient(to),
        subject: `Reset your ${appName} password`,
        text,
        html,
      });
    } catch (error) {
      // Don't reveal delivery problems to the requester (it would leak which
      // emails have accounts); log for the operator instead.
      this.logger.error(
        `Could not send password reset email to ${to}: ${String(error)}`,
      );
    }
  }

  /** Tells the account owner their password was just changed. Never throws. */
  async sendPasswordChangedEmail(to: string): Promise<void> {
    const transporter = this.getTransporter();
    if (!transporter) {
      this.logger.log(`SMTP not configured; password changed notice for ${to}`);
      return;
    }

    const appName = process.env.COMPANY_NAME || 'BigWigs';
    const { text, html } = renderEmail(appName, {
      heading: 'Your password was changed',
      paragraphs: [
        `The password for your ${appName} account was just changed, and you have been signed out of all devices.`,
        'If you made this change, no further action is needed.',
      ],
      note: "If this wasn't you, reset your password immediately and contact your administrator so they can secure your account.",
    });
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        ...this.recipient(to),
        subject: `Security alert: your ${appName} password was changed`,
        text,
        html,
      });
    } catch (error) {
      this.logger.error(
        `Could not send password changed email to ${to}: ${String(error)}`,
      );
    }
  }

  /** A short notice with one link back into the app. Never throws. */
  async sendNotificationEmail(
    to: string,
    subject: string,
    body: string,
    url: string,
    options: NotificationEmailOptions = {},
  ): Promise<void> {
    const transporter = this.getTransporter();
    if (!transporter) {
      this.logger.debug(`SMTP not configured; skipped "${subject}" to ${to}`);
      return;
    }

    const appName = process.env.COMPANY_NAME || 'BigWigs';
    const { text, html } = renderEmail(appName, {
      heading: subject,
      paragraphs: [options.intro, body].filter((p): p is string => !!p),
      cta: { label: options.cta ?? `Open ${appName}`, url },
      note: options.note,
    });
    try {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        ...this.recipient(to),
        subject: options.category
          ? `${options.category}: ${subject} · ${appName}`
          : `${subject} · ${appName}`,
        text,
        html,
      });
    } catch (error) {
      this.logger.error(
        `Could not send "${subject}" email to ${to}: ${String(error)}`,
      );
    }
  }
}

interface EmailContent {
  heading: string;
  paragraphs: string[];
  cta?: { label: string; url: string };
  note?: string;
}

/** One branded layout for every message: header band, card, button, footer. */
function renderEmail(
  appName: string,
  { heading, paragraphs, cta, note }: EmailContent,
): { text: string; html: string } {
  const text = [
    heading,
    '',
    'Hello,',
    '',
    ...paragraphs.flatMap((p) => [p, '']),
    ...(cta ? [`${cta.label}: ${cta.url}`, ''] : []),
    ...(note ? [note, ''] : []),
    'Regards,',
    `${appName} HR Team`,
    '',
    `This is an automated message from ${appName}. Please do not reply to this email.`,
  ].join('\n');

  const font =
    "font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
  const button = cta
    ? `<p style="margin:22px 0;"><a href="${escapeHtml(cta.url)}" style="display:inline-block;background:#1e3a8a;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:6px;">${escapeHtml(cta.label)}</a></p>
<p style="margin:0 0 14px;font-size:13px;color:#52606d;">Button not working? Copy and paste this link into your browser:<br><a href="${escapeHtml(cta.url)}" style="color:#1e3a8a;word-break:break-all;">${escapeHtml(cta.url)}</a></p>`
    : '';
  const noteHtml = note
    ? `<p style="margin:0 0 14px;padding:12px 14px;background:#f4f6f8;border-radius:6px;font-size:13px;color:#52606d;">${escapeHtml(note)}</p>`
    : '';
  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#f4f6f8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e3e7ec;">
<tr><td style="background:#1e3a8a;padding:18px 28px;${font}font-size:18px;font-weight:600;color:#ffffff;">${escapeHtml(appName)}</td></tr>
<tr><td style="padding:28px;${font}color:#1f2933;font-size:15px;line-height:1.6;">
<h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#111827;">${escapeHtml(heading)}</h1>
<p style="margin:0 0 14px;">Hello,</p>
${paragraphs.map((p) => `<p style="margin:0 0 14px;">${escapeHtml(p)}</p>`).join('\n')}
${button}
${noteHtml}
<p style="margin:22px 0 0;">Regards,<br>${escapeHtml(appName)} HR Team</p>
</td></tr>
<tr><td style="padding:16px 28px;background:#f9fafb;border-top:1px solid #e3e7ec;${font}font-size:12px;color:#7b8794;">This is an automated message from ${escapeHtml(appName)}. Please do not reply to this email.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
  return { text, html };
}

/** Names, comments and reasons come from users, so never put them in HTML raw. */
const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
