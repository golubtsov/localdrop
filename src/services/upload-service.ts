import type { config } from '../config';
import type { UploadResult } from '../types/upload';
import {
  buildUploadPath,
  getExtension,
  sanitizeSenderName,
  saveWithAvailableFilename
} from '../utils/file';
import { Logger } from './logger';

type AppConfig = typeof config;

export class UploadService {
  constructor(
    private readonly appConfig: AppConfig,
    private readonly logger: Logger
  ) {}

  async upload(files: File[], senderValue: string | undefined): Promise<UploadResult> {
    const sender = this.appConfig.senderEnabled ? sanitizeSenderName(senderValue) : undefined;
    const targetUploadDir = sender
      ? buildUploadPath(this.appConfig.uploadDir, sender)
      : this.appConfig.uploadDir;
    const uploaded: UploadResult['uploaded'] = [];
    const rejected: UploadResult['rejected'] = [];

    await Promise.all(
      files.map(async (file) => {
        const originalName = file.name || 'file';
        const extension = getExtension(originalName);

        if (file.size === 0) {
          rejected.push({ originalName, reason: 'File is empty' });
          return;
        }

        if (
          this.appConfig.allowedExtensions &&
          !this.appConfig.allowedExtensions.has(extension)
        ) {
          rejected.push({ originalName, reason: 'Extension is not allowed' });
          return;
        }

        if (file.size > this.appConfig.maxFileSize) {
          rejected.push({ originalName, reason: 'File exceeds max size' });
          return;
        }

        const savedAs = await saveWithAvailableFilename(targetUploadDir, file);
        const savedPath = sender ? `${sender}/${savedAs}` : savedAs;

        uploaded.push({
          originalName,
          savedAs,
          savedPath,
          ...(sender ? { sender } : {}),
          size: file.size
        });
      })
    );

    this.logger.info(
      `Upload finished: sender=${sender ?? 'disabled'}, uploaded=${uploaded.length}, rejected=${rejected.length}`
    );

    return { uploaded, rejected };
  }
}
