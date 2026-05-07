import { t } from 'elysia';

export const openFileRequestSchema = t.Object({
  savedPath: t.String()
});
