export declare class MailService {
    private readonly logger;
    sendPasswordResetEmail(to: string, resetUrl: string): Promise<void>;
}
