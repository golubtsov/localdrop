import { FileManagerService } from '../services/file-manager-service';

export class OpenFileController {
  constructor(private readonly fileManagerService: FileManagerService) {}

  open(savedPath: string) {
    this.fileManagerService.openUploadedFile(savedPath);

    return { opened: true };
  }
}
