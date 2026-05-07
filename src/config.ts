import { mkdirSync } from 'node:fs';
import { basename, dirname, isAbsolute, resolve } from 'node:path';

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';
const DEFAULT_PUBLIC_DIR = './public';
const DEFAULT_UPLOAD_DIR = './uploads';
const DEFAULT_MAX_FILE_SIZE_MB = 20;
const DEFAULT_SENDER_ENABLED = false;

function parsePort(value: string | undefined) {
  const port = Number(value ?? DEFAULT_PORT);

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  return port;
}

function parseExtensions(value: string | undefined) {
  if (value === undefined || value === '') {
    return null;
  }

  const extensions = value
    .split(',')
    .map((extension) => extension.trim().toLowerCase().replace(/^\./, ''))
    .filter(Boolean);

  if (extensions.length === 0) {
    return null;
  }

  return new Set(extensions);
}

function parseMaxFileSize(value: string | undefined) {
  const maxFileSizeMb = Number(value ?? DEFAULT_MAX_FILE_SIZE_MB);

  if (!Number.isFinite(maxFileSizeMb) || maxFileSizeMb <= 0) {
    throw new Error('MAX_FILE_SIZE_MB must be a positive number');
  }

  return Math.floor(maxFileSizeMb * 1024 * 1024);
}

function parseBoolean(value: string | undefined, fallback: boolean) {
  if (value === undefined || value === '') {
    return fallback;
  }

  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

function getRuntimeBaseDir() {
  const executableName = basename(process.execPath).toLowerCase();
  const isBunCli = executableName === 'bun' || executableName === 'bun.exe';

  return isBunCli ? process.cwd() : dirname(process.execPath);
}

function resolveRuntimePath(value: string | undefined, fallback: string) {
  const targetPath = value ?? fallback;

  if (isAbsolute(targetPath)) {
    return targetPath;
  }

  return resolve(getRuntimeBaseDir(), targetPath);
}

const maxFileSizeMb = Number(Bun.env.MAX_FILE_SIZE_MB ?? DEFAULT_MAX_FILE_SIZE_MB);

export const config = {
  port: parsePort(Bun.env.PORT),
  host: Bun.env.HOST || DEFAULT_HOST,
  publicDir: resolveRuntimePath(Bun.env.PUBLIC_DIR, DEFAULT_PUBLIC_DIR),
  uploadDir: resolveRuntimePath(Bun.env.UPLOAD_DIR, DEFAULT_UPLOAD_DIR),
  allowedExtensions: parseExtensions(Bun.env.ALLOWED_EXTENSIONS),
  maxFileSize: parseMaxFileSize(Bun.env.MAX_FILE_SIZE_MB),
  maxFileSizeMb,
  senderEnabled: parseBoolean(Bun.env.SENDER_ENABLED, DEFAULT_SENDER_ENABLED)
};

mkdirSync(config.uploadDir, { recursive: true });
