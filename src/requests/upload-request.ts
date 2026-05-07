import { t } from 'elysia';

export const uploadRequestSchema = t.Object({
  files: t.Union([t.File(), t.Files()]),
  sender: t.Optional(t.String())
});

type UploadRequestBody = {
  files: File | File[];
  sender?: string;
};

export function normalizeUploadRequest(body: UploadRequestBody) {
  return {
    files: Array.isArray(body.files) ? body.files : [body.files],
    sender: body.sender
  };
}
