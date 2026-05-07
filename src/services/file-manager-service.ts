import { existsSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import type { config } from '../config';
import { Logger } from './logger';

type AppConfig = typeof config;

export class FileManagerService {
  constructor(
    private readonly appConfig: AppConfig,
    private readonly logger: Logger
  ) {}

  openUploadedFile(savedPath: string) {
    const filePath = this.resolveUploadedPath(savedPath);

    if (!existsSync(filePath)) {
      throw new Error('File does not exist');
    }

    const folderPath = dirname(filePath);
    const command = this.getOpenCommand(folderPath);

    Bun.spawn(command, {
      stdout: 'ignore',
      stderr: 'ignore'
    });

    this.logger.info(`Opened file manager: ${folderPath}`);
  }

  private resolveUploadedPath(savedPath: string) {
    const filePath = resolve(this.appConfig.uploadDir, savedPath);
    const uploadRoot = resolve(this.appConfig.uploadDir);

    if (filePath !== uploadRoot && !filePath.startsWith(`${uploadRoot}${sep}`)) {
      throw new Error('Path is outside upload directory');
    }

    return filePath;
  }

  private getOpenCommand(folderPath: string) {
    if (process.platform === 'win32') {
      return ['explorer.exe', folderPath];
    }

    if (process.platform === 'darwin') {
      return ['open', folderPath];
    }

    return ['xdg-open', folderPath];
  }
}
