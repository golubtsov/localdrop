type LogLevel = 'info' | 'success' | 'warn' | 'error' | 'http';

const colors = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  white: '\x1b[37m'
};

const labels: Record<LogLevel, string> = {
  info: 'info',
  success: 'ok',
  warn: 'warn',
  error: 'error',
  http: 'http'
};

const labelColors: Record<LogLevel, string> = {
  info: colors.blue,
  success: colors.green,
  warn: colors.yellow,
  error: colors.red,
  http: colors.cyan
};

export class Logger {
  info(message: string) {
    this.write('info', message);
  }

  success(message: string) {
    this.write('success', message);
  }

  warn(message: string) {
    this.write('warn', message);
  }

  error(message: string, error?: unknown) {
    this.write('error', message);

    if (error) {
      console.error(error);
    }
  }

  http(method: string, url: string) {
    this.write('http', `${method} ${url}`);
  }

  route(method: string, path: string, description: string) {
    const methodColor = method === 'GET' ? colors.green : colors.yellow;

    console.log(
      `${methodColor}${method.padEnd(6)}${colors.reset} ${colors.cyan}${path.padEnd(12)}${colors.reset} ${description}`
    );
  }

  section(title: string) {
    console.log(`${colors.white}${title}${colors.reset}`);
  }

  config(key: string, value: string | number) {
    console.log(`  ${colors.dim}${key}=${colors.reset}${value}`);
  }

  blank() {
    console.log('');
  }

  private write(level: LogLevel, message: string) {
    const color = labelColors[level];
    const label = labels[level].padEnd(5);

    console.log(`${color}${label}${colors.reset} ${message}`);
  }
}
