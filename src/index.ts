import { config } from './config';
import { NetworkController } from './controllers/network-controller';
import { OpenFileController } from './controllers/open-file-controller';
import { UploadController } from './controllers/upload-controller';
import { createRouter } from './router';
import { FileManagerService } from './services/file-manager-service';
import { Logger } from './services/logger';
import { NetworkService } from './services/network-service';
import { UploadService } from './services/upload-service';

function formatAllowedExtensions() {
  return config.allowedExtensions ? [...config.allowedExtensions].join(', ') : 'all';
}

const logger = new Logger();
const fileManagerService = new FileManagerService(config, logger);
const networkService = new NetworkService();
const uploadService = new UploadService(config, logger);

const app = createRouter({
  appConfig: config,
  logger,
  networkController: new NetworkController(config, networkService),
  openFileController: new OpenFileController(fileManagerService),
  uploadController: new UploadController(uploadService)
}).listen({
  hostname: config.host,
  port: config.port
});

const lanUrls = networkService.getLanUrls(config.port);

logger.section('Config:');
logger.config('HOST', config.host);
logger.config('PORT', config.port);
logger.config('PUBLIC_DIR', config.publicDir);
logger.config('UPLOAD_DIR', config.uploadDir);
logger.config('ALLOWED_EXTENSIONS', formatAllowedExtensions());
logger.config('MAX_FILE_SIZE_MB', config.maxFileSizeMb);
logger.config('SENDER_ENABLED', String(config.senderEnabled));
logger.blank();
logger.success(`Uploader is running at http://localhost:${app.server?.port}`);

for (const url of lanUrls) {
  logger.info(`Wi-Fi/LAN URL: ${url}`);
}
