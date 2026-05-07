import { routeDefinitions } from '../src/routes/route-definitions';
import { Logger } from '../src/services/logger';

const routes = Object.values(routeDefinitions);
const logger = new Logger();

logger.section('Application routes:');
logger.blank();

for (const route of routes) {
  logger.route(route.method, route.path, route.description);
}
