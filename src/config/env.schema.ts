import { z } from 'zod';

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  GCP_TYPE: z.string().min(1),
  GCP_PROJECT_ID: z.string().min(1),
  GCP_PRIVATE_KEY_ID: z.string().min(1),
  GCP_CLIENT_EMAIL: z.string().min(1),
  GCP_CLIENT_ID: z.string().min(1),
  GCP_UNIVERSE_DOMAIN: z.string().min(1),
  GCP_PRIVATE_KEY: z.string().min(1),
  GCP_STORAGE_BUCKET: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  const parsed = envSchema.safeParse(config);

  if (!parsed.success) {
    const details = parsed.error.flatten().fieldErrors;
    throw new Error(
      `Invalid environment variables: ${JSON.stringify(details)}`,
    );
  }

  return parsed.data;
}
