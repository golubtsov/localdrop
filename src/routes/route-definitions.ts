export type RouteDefinition = {
  method: 'GET' | 'POST';
  path: string;
  description: string;
};

export const routeDefinitions = {
  network: {
    method: 'GET',
    path: '/network',
    description: 'Returns local and Wi-Fi/LAN URLs for QR code rendering.'
  },
  openFile: {
    method: 'POST',
    path: '/open-file',
    description: 'Opens the uploaded file location in the server file manager.'
  },
  upload: {
    method: 'POST',
    path: '/upload',
    description: 'Accepts multipart file uploads and saves files by sender folder.'
  }
} satisfies Record<string, RouteDefinition>;
