import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Injectable, Logger } from '@nestjs/common';
import { createTransport, type Transporter } from 'nodemailer';

/**
 * Logos are attached inline (cid:) rather than linked, so they show even when the app is on
 * localhost or the client blocks remote images. If the files are missing the header falls back
 * to a lettered badge.
 */
const loadLogo = (file: string, cid: string) => {
  try {
    return {
      filename: file,
      content: readFileSync(join(__dirname, 'assets', file)),
      cid,
      contentType: 'image/png',
      contentDisposition: 'inline' as const,
    };
  } catch {
    return null;
  }
};
const LOGO_LIGHT = loadLogo('email-logo.png', 'bw-logo');
const LOGO_DARK = loadLogo('email-logo-dark.png', 'bw-logo-dark');
/** Publicly hosted logo (client/public/logo.png). Set EMAIL_LOGO_URL to override, or to "" to use the inline cid logos. */
const LOGO_URL = process.env.EMAIL_LOGO_URL ?? 'https://hrm.bigwigstech.com/logo.png';
const LOGO_ATTACHMENTS = LOGO_URL ? [] : [LOGO_LIGHT, LOGO_DARK].filter(
  (a): a is NonNullable<typeof a> => a !== null,
);

export interface NotificationEmailOptions {
  /** Subject prefix, e.g. "Action required". */
  category?: string;
  /** One sentence that says why the person is getting this. */
  intro?: string;
  /** Button label. */
  cta?: string;
  note?: string;
}

interface OutgoingMail {
  to: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
}

/**
 * Sends transactional email through Resend when RESEND_API_KEY is set, otherwise over SMTP
 * when SMTP_HOST is set. With neither (local dev), nothing is sent and the message's link is
 * logged instead so the flow stays usable.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter | null | undefined;

  private get useResend(): boolean {
    return !!process.env.RESEND_API_KEY?.trim();
  }

  /** True when some provider is configured. */
  private get configured(): boolean {
    return this.useResend || this.getTransporter() !== null;
  }

  /** Sends one message through the configured provider. Throws on failure. */
  private async deliver(mail: OutgoingMail): Promise<void> {
    const from = process.env.MAIL_FROM || process.env.SMTP_USER;
    if (this.useResend) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.MAIL_FROM || 'BigWigs HR <onboarding@resend.dev>',
          to: [mail.to],
          subject: mail.subject,
          text: mail.text,
          html: mail.html,
          headers: mail.headers,
          attachments: LOGO_ATTACHMENTS.map((a) => ({
            filename: a.filename,
            content: a.content.toString('base64'),
            content_id: a.cid,
            content_type: 'image/png',
          })),
        }),
      });
      if (!res.ok) {
        throw new Error(`Resend ${res.status}: ${await res.text()}`);
      }
      return;
    }
    await this.getTransporter()!.sendMail({
      from,
      ...mail,
      attachments: LOGO_ATTACHMENTS,
    });
  }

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
    if (!this.configured) {
      // The link signs its holder in, so it is only printed on a developer's
      // machine and never into production logs.
      const link =
        process.env.NODE_ENV === 'production' ? '(hidden)' : resetUrl;
      this.logger.log(
        `Email not configured; password reset link for ${to}: ${link}`,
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
      await this.deliver({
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
    if (!this.configured) {
      this.logger.log(`Email not configured; password changed notice for ${to}`);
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
      await this.deliver({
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
    if (!this.configured) {
      this.logger.debug(`Email not configured; skipped "${subject}" to ${to}`);
      return;
    }

    const appName = process.env.COMPANY_NAME || 'BigWigs';
    const { text, html } = renderEmail(appName, {
      heading: subject,
      paragraphs: [options.intro, body].filter((p): p is string => !!p),
      cta: { label: options.cta ?? `Open ${appName}`, url },
      note: options.note,
      eyebrow: options.category,
    });
    try {
      await this.deliver({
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
  /** Small label above the heading, e.g. "Action required". */
  eyebrow?: string;
}

/**
 * The palette every screen of the app uses (see client/src/index.css), written out as plain
 * values because email clients don't understand CSS variables. Dark values apply in clients
 * that honour prefers-color-scheme.
 */
const COLORS = {
  page: '#F4F5F8',
  surface: '#FFFFFF',
  subtle: '#F7F7FA',
  panel: '#F1EFFE',
  border: '#ECEDF2',
  text: '#15161A',
  body: '#3E4150',
  muted: '#646878',
  accent: '#5B4CF0',
  accentText: '#4B3FD9',
  accentTint: '#EEEBFF',
  accentOnTint: '#3A30B0',
  onAccent: '#FFFFFF',
};

/** One branded layout for every message: header, card, button, footer. */
function renderEmail(
  appName: string,
  { heading, paragraphs, cta, note, eyebrow }: EmailContent,
): { text: string; html: string } {
  const text = [
    ...(eyebrow ? [eyebrow.toUpperCase()] : []),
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

  const c = COLORS;
  const font =
    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";
  const initial = escapeHtml((appName.trim()[0] ?? 'B').toUpperCase());
  const preheader = escapeHtml(paragraphs[0] ?? heading);

  const headerHtml = LOGO_URL
    ? `<img src="${escapeHtml(LOGO_URL)}" alt="${escapeHtml(appName)}" width="150" style="display:block;height:auto;width:150px;border:0;">`
    : LOGO_LIGHT && LOGO_DARK
      ? `<img src="cid:bw-logo" alt="${escapeHtml(appName)}" height="40" class="bw-logo-light" style="display:block;height:40px;width:auto;border:0;"><img src="cid:bw-logo-dark" alt="${escapeHtml(appName)}" height="40" class="bw-logo-dark" style="display:none;height:40px;width:auto;border:0;max-height:0;overflow:hidden;">`
      : `<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td width="32" height="32" align="center" valign="middle" bgcolor="${c.accent}" style="background:${c.accent};border-radius:9px;color:${c.onAccent};font-size:16px;font-weight:700;${font}">${initial}</td>
<td style="padding-left:10px;${font}font-size:16px;font-weight:700;color:${c.text};" class="bw-head">${escapeHtml(appName)}</td>
</tr></table>`;
  const eyebrowHtml = eyebrow
    ? `<p style="margin:0 0 14px;"><span class="bw-chip" style="display:inline-block;padding:4px 10px;border-radius:999px;background:${c.accentTint};color:${c.accentOnTint};font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(eyebrow)}</span></p>`
    : '';
  const button = cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 8px;"><tr><td class="bw-button" bgcolor="${c.accent}" style="background:${c.accent};border-radius:999px;"><a href="${escapeHtml(cta.url)}" class="bw-button-link" style="display:inline-block;padding:13px 28px;${font}font-size:15px;font-weight:600;color:${c.onAccent};text-decoration:none;border-radius:999px;">${escapeHtml(cta.label)}</a></td></tr></table>
<p style="margin:14px 0 0;font-size:12px;line-height:1.6;color:${c.muted};" class="bw-muted">Button not working? Copy and paste this link into your browser:<br><a href="${escapeHtml(cta.url)}" class="bw-link" style="color:${c.accentText};word-break:break-all;">${escapeHtml(cta.url)}</a></p>`
    : '';
  const noteHtml = note
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 0;"><tr><td class="bw-panel" style="padding:14px 16px;background:${c.panel};border-radius:12px;font-size:13px;line-height:1.6;color:${c.body};">${escapeHtml(note)}</td></tr></table>`
    : '';

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(heading)}</title>
<style>
@media (prefers-color-scheme: dark) {
  .bw-page { background:#0E0F13 !important; }
  .bw-card { background:#16171C !important; border-color:#26272E !important; }
  .bw-head { color:#F2F3F5 !important; }
  .bw-text { color:#D2D4DC !important; }
  .bw-muted { color:#8F92A1 !important; }
  .bw-footer { background:#1C1D23 !important; border-color:#26272E !important; }
  .bw-panel { background:#1E1B33 !important; color:#D2D4DC !important; }
  .bw-chip { background:rgba(106,92,245,0.16) !important; color:#C4BDFF !important; }
  .bw-link { color:#A99FFF !important; }
  .bw-button { background:#6A5CF5 !important; }
  .bw-logo-light { display:none !important; }
  .bw-logo-dark { display:block !important; max-height:none !important; }
}
@media (max-width: 480px) {
  .bw-pad { padding-left:22px !important; padding-right:22px !important; }
}
</style>
</head>
<body class="bw-page" style="margin:0;padding:0;background:${c.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;line-height:1px;color:${c.page};">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="bw-page" style="background:${c.page};padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
<tr><td class="bw-pad" style="padding:0 4px 18px;${font}">
${headerHtml}
</td></tr>
<tr><td class="bw-card" style="background:${c.surface};border:1px solid ${c.border};border-radius:20px;overflow:hidden;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr><td class="bw-pad bw-text" style="padding:32px 36px 30px;${font}color:${c.body};font-size:15px;line-height:1.65;">
${eyebrowHtml}
<h1 class="bw-head" style="margin:0 0 18px;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:${c.text};">${escapeHtml(heading)}</h1>
<p style="margin:0 0 14px;">Hello,</p>
${paragraphs.map((p) => `<p style="margin:0 0 14px;">${escapeHtml(p)}</p>`).join('\n')}
${button}
${noteHtml}
<p style="margin:26px 0 0;">Regards,<br><strong class="bw-head" style="color:${c.text};">${escapeHtml(appName)} HR Team</strong></p>
</td></tr>
<tr><td class="bw-pad bw-footer" style="padding:16px 36px;background:${c.subtle};border-top:1px solid ${c.border};${font}font-size:12px;line-height:1.6;color:${c.muted};">This is an automated message from ${escapeHtml(appName)}. Please do not reply to this email.</td></tr>
</table>
</td></tr>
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
