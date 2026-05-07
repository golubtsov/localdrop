import { Elysia } from 'elysia';
import { staticPlugin } from '@elysiajs/static';
import type { config } from './config';
import { NetworkController } from './controllers/network-controller';
import { OpenFileController } from './controllers/open-file-controller';
import { UploadController } from './controllers/upload-controller';
import { openFileRequestSchema } from './requests/open-file-request';
import { normalizeUploadRequest, uploadRequestSchema } from './requests/upload-request';
import { routeDefinitions } from './routes/route-definitions';
import { Logger } from './services/logger';

type RouterDeps = {
  appConfig: typeof config;
  logger: Logger;
  networkController: NetworkController;
  openFileController: OpenFileController;
  uploadController: UploadController;
};

export function createRouter({
  appConfig,
  logger,
  networkController,
  openFileController,
  uploadController
}: RouterDeps) {
  return new Elysia()
    .onRequest(({ request }) => {
      const url = new URL(request.url);

      logger.http(request.method, url.pathname);
    })
    .use(
      staticPlugin({
        assets: appConfig.publicDir,
        prefix: '/'
      })
    )
    .get(routeDefinitions.network.path, () => networkController.show())
    .post(
      routeDefinitions.openFile.path,
      ({ body, set }) => {
        try {
          return openFileController.open(body.savedPath);
        } catch (error) {
          set.status = 400;
          logger.error('Could not open uploaded file', error);

          return { opened: false };
        }
      },
      {
        body: openFileRequestSchema
      }
    )
    .post(
      routeDefinitions.upload.path,
      async ({ body, set }) => {
        const request = normalizeUploadRequest(body);

        if (request.files.length === 0) {
          set.status = 400;
          return {
            uploaded: [],
            rejected: [{ originalName: '', reason: 'No files provided' }]
          };
        }

        return uploadController.store(request.files, request.sender);
      },
      {
        body: uploadRequestSchema
      }
    );
}
