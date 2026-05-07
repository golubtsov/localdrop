import { basename, extname, join } from 'node:path';
import { mkdir, open } from 'node:fs/promises';

const UNSAFE_FILENAME_CHARS = /[^\p{L}\p{N}._-]/gu;
const FALLBACK_NAME = 'file';
const FALLBACK_SENDER = 'unknown';

export function getExtension(filename: string) {
  return extname(filename).slice(1).toLowerCase();
}

export function sanitizeOriginalName(filename: string) {
  const base = basename(filename).replace(UNSAFE_FILENAME_CHARS, '_');
  const cleaned = base.replace(/_+/g, '_').replace(/^\.+/, '').slice(0, 140);

  return cleaned || FALLBACK_NAME;
}

export function sanitizeSenderName(sender: string | undefined) {
  const rawSender = sender?.trim() || FALLBACK_SENDER;
  const safeSender = basename(rawSender)
    .replace(UNSAFE_FILENAME_CHARS, '_')
    .replace(/_+/g, '_')
    .replace(/^\.+/, '')
    .slice(0, 80);

  return safeSender || FALLBACK_SENDER;
}

export function buildUploadPath(uploadDir: string, filename: string) {
  return join(uploadDir, filename);
}

function buildCandidate(baseName: string, extension: string, counter: number) {
  return counter === 0 ? `${baseName}${extension}` : `${baseName}(${counter})${extension}`;
}

export async function saveWithAvailableFilename(uploadDir: string, file: File) {
  await mkdir(uploadDir, { recursive: true });

  const arrayBuffer = await file.arrayBuffer();
  const safeOriginalName = sanitizeOriginalName(file.name || FALLBACK_NAME);
  const extension = extname(safeOriginalName);
  const nameWithoutExtension = extension
    ? safeOriginalName.slice(0, -extension.length)
    : safeOriginalName;
  let counter = 0;

  while (true) {
    const candidate = buildCandidate(nameWithoutExtension, extension, counter);
    const uploadPath = buildUploadPath(uploadDir, candidate);

    try {
      const handle = await open(uploadPath, 'wx');

      try {
        await handle.writeFile(new Uint8Array(arrayBuffer));
      } finally {
        await handle.close();
      }

      return candidate;
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'EEXIST') {
        counter += 1;
        continue;
      }

      throw error;
    }
  }
}
