import { PrismaPg } from '@prisma/adapter-pg';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma/client';

/** Reads a positive integer env var, falling back when unset or invalid. */
const intEnv = (key: string, fallback: number) => {
  const value = Number(process.env[key]);
  return Number.isInteger(value) && value > 0 ? value : fallback;
};

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    super({
      adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL,
        // Kept small: the DB sits behind Supabase's pooler, which caps
        // connections across every instance of this API.
        max: intEnv('DB_POOL_MAX', 10),
        // Release idle connections before the pooler drops them on us.
        idleTimeoutMillis: intEnv('DB_POOL_IDLE_TIMEOUT_MS', 30_000),
        // Fail fast instead of queueing forever when the pool is exhausted
        // or the database is unreachable.
        connectionTimeoutMillis: intEnv('DB_POOL_CONNECT_TIMEOUT_MS', 10_000),
        keepAlive: true,
      }),
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
