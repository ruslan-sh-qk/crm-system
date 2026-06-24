import { DB_CONNECTION } from '@crm-system/shared-utils';
import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

interface DatabaseModuleOptions<TSchema extends Record<string, unknown>> {
  schema: TSchema;
}

@Module({})
export class CrmSystemDatabaseModule {
  static forRootAsync<TSchema extends Record<string, unknown>>(
    options: DatabaseModuleOptions<TSchema>,
  ): DynamicModule {
    return {
      module: CrmSystemDatabaseModule,
      imports: [ConfigModule],
      providers: [
        {
          provide: DB_CONNECTION,
          inject: [ConfigService],
          useFactory: (configService: ConfigService): NodePgDatabase<TSchema> => {
            const pool = new Pool({
              host: configService.getOrThrow<string>('DB_HOST'),
              port: configService.getOrThrow<number>('DB_PORT'),
              user: configService.getOrThrow<string>('DB_USER'),
              password: configService.getOrThrow<string>('DB_PASSWORD'),
              database: configService.getOrThrow<string>('DB_NAME'),
            });

            return drizzle(pool, { schema: options.schema });
          },
        },
      ],
      exports: [DB_CONNECTION],
      global: true,
    };
  }
}
