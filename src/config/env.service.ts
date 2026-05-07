import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Env } from './env.schema';

@Injectable()
export class EnvService {
  constructor(private readonly configService: ConfigService<Env>) {}

  private get<K extends keyof Env>(key: K): Env[K] {
    const value = this.configService.get(key);
    if (value === undefined) {
      throw new Error(`Missing env var: ${key}`);
    }
    return value as Env[K];
  }

  get databaseUrl(): string {
    return this.get('DATABASE_URL');
  }

  get gcpStorageBucket(): string {
    return this.get('GCP_STORAGE_BUCKET');
  }

  get gcpStorageCredentials() {
    return {
      type: this.get('GCP_TYPE'),
      project_id: this.get('GCP_PROJECT_ID'),
      private_key_id: this.get('GCP_PRIVATE_KEY_ID'),
      client_email: this.get('GCP_CLIENT_EMAIL'),
      client_id: this.get('GCP_CLIENT_ID'),
      universe_domain: this.get('GCP_UNIVERSE_DOMAIN'),
      private_key: this.get('GCP_PRIVATE_KEY').replace(/\\n/g, '\n'),
    };
  }
}
