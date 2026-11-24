import { createTransport } from 'nodemailer';
import { MailService } from './mail.service';

jest.mock('nodemailer', () => ({ createTransport: jest.fn() }));

describe('MailService.sendPasswordResetEmail', () => {
  const env = { ...process.env };
  const sendMail = jest.fn();
  const createTransportMock = createTransport as jest.Mock;
  let service: MailService;
  let logSpy: jest.SpyInstance;
  let errorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...env };
    delete process.env.SMTP_HOST;
    createTransportMock.mockReturnValue({ sendMail });
    service = new MailService();
    logSpy = jest
      .spyOn(service['logger'], 'log')
      .mockImplementation(() => undefined);
    errorSpy = jest
      .spyOn(service['logger'], 'error')
      .mockImplementation(() => undefined);
  });

  afterAll(() => {
    process.env = env;
  });

  it('only logs the link when SMTP is not configured', async () => {
    await service.sendPasswordResetEmail(
      'a@company.com',
      'http://app/reset-password?token=t',
    );

    expect(createTransportMock).not.toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('http://app/reset-password?token=t'),
    );
  });

  it('sends the reset link over SMTP when configured', async () => {
    process.env.SMTP_HOST = 'smtp.example.com';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'hr@company.com';
    process.env.SMTP_PASSWORD = 'secret';
    process.env.COMPANY_NAME = 'BigWigs';

    await service.sendPasswordResetEmail(
      'a@company.com',
      'http://app/reset-password?token=t',
    );

    expect(createTransportMock).toHaveBeenCalledWith({
      host: 'smtp.example.com',
      port: 465,
      secure: true,
      auth: { user: 'hr@company.com', pass: 'secret' },
    });
    const message = sendMail.mock.calls[0][0] as Record<string, string>;
    expect(message).toMatchObject({
      from: 'hr@company.com',
      to: 'a@company.com',
      subject: 'Reset your BigWigs password',
    });
    expect(message.text).toContain('http://app/reset-password?token=t');
    expect(message.html).toContain('href="http://app/reset-password?token=t"');
  });

  it('uses STARTTLS on other ports and prefers MAIL_FROM as sender', async () => {
    process.env.SMTP_HOST = 'smtp.example.com';
    process.env.SMTP_PORT = '587';
    process.env.MAIL_FROM = 'BigWigs HR <hr@company.com>';

    await service.sendPasswordResetEmail('a@company.com', 'http://link');

    expect(createTransportMock.mock.calls[0][0]).toMatchObject({
      port: 587,
      secure: false,
      auth: undefined,
    });
    expect(sendMail.mock.calls[0][0].from).toBe('BigWigs HR <hr@company.com>');
  });

  it('swallows delivery errors so the requester learns nothing', async () => {
    process.env.SMTP_HOST = 'smtp.example.com';
    sendMail.mockRejectedValueOnce(new Error('connection refused'));

    await expect(
      service.sendPasswordResetEmail('a@company.com', 'http://link'),
    ).resolves.toBeUndefined();
    expect(errorSpy).toHaveBeenCalled();
  });

  it('creates the SMTP transport once and reuses it', async () => {
    process.env.SMTP_HOST = 'smtp.example.com';

    await service.sendPasswordResetEmail('a@company.com', 'http://1');
    await service.sendPasswordResetEmail('b@company.com', 'http://2');

    expect(createTransportMock).toHaveBeenCalledTimes(1);
    expect(sendMail).toHaveBeenCalledTimes(2);
  });
});

describe('MailService.sendNotificationEmail layout', () => {
  const env = { ...process.env };
  const sendMail = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = {
      ...env,
      SMTP_HOST: 'smtp.example.com',
      COMPANY_NAME: 'BigWigs',
    };
    (createTransport as jest.Mock).mockReturnValue({ sendMail });
    sendMail.mockResolvedValue(undefined);
  });

  afterAll(() => {
    process.env = env;
  });

  it('uses the app palette, shows the category as a label and escapes user text', async () => {
    await new MailService().sendNotificationEmail(
      'a@company.com',
      'Leave request',
      'Asha asked for <b>2 days</b>',
      'http://app/leave/approvals',
      { category: 'Action required', cta: 'Review request' },
    );

    const mail = sendMail.mock.calls[0][0] as {
      html: string;
      text: string;
      subject: string;
    };
    expect(mail.subject).toBe('Action required: Leave request · BigWigs');
    expect(mail.html).toContain('#5B4CF0'); // accent button
    expect(mail.html).toContain('Action required'); // eyebrow chip
    expect(mail.html).toContain('prefers-color-scheme: dark');
    expect(mail.html).toContain('Review request');
    expect(mail.html).toContain('&lt;b&gt;2 days&lt;/b&gt;');
    expect(mail.html).not.toContain('<b>2 days</b>');
    expect(mail.text).toContain('ACTION REQUIRED');
  });
});
