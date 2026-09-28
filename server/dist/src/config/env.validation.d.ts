declare class EnvironmentVariables {
    DATABASE_URL: string;
    DIRECT_URL: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN?: string;
    CLIENT_URL?: string;
}
export declare function validateEnv(config: Record<string, unknown>): EnvironmentVariables;
export {};
