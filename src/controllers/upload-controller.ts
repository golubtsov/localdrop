import { UploadService } from '../services/upload-service';

export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  async store(files: File[], sender: string | undefined) {
    return this.uploadService.upload(files, sender);
  }
}
