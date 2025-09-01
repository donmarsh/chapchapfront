import fs from 'fs';
import path from 'path';

class Logger {
  private logFile: string;
  private errorFile: string;

  constructor() {
    // Use standard `logs` directory inside project root. Ensure it's created.
    const logsDir = path.join(process.cwd(), 'logs');
    try {
      if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
      }
    } catch (err) {
      // fallback to process cwd if creation fails
      console.error('Logger: failed to create logs directory', err);
    }

    this.logFile = path.join(logsDir, 'app.log');
    this.errorFile = path.join(logsDir, 'error.log');
  }

  private formatMessage(level: string, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const formattedData = data ? `\nData: ${JSON.stringify(data, null, 2)}` : '';
    return `[${timestamp}] [${level}] ${message}${formattedData}\n`;
  }

  private writeToFile(file: string, content: string) {
    try {
      fs.appendFileSync(file, content);
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  info(message: string, data?: any) {
    const formattedMessage = this.formatMessage('INFO', message, data);
    this.writeToFile(this.logFile, formattedMessage);
  }

  error(message: string, error?: any) {
    const formattedMessage = this.formatMessage('ERROR', message, error);
    this.writeToFile(this.errorFile, formattedMessage);
  }

  debug(message: string, data?: any) {
    if (process.env.NODE_ENV === 'development') {
      const formattedMessage = this.formatMessage('DEBUG', message, data);
      this.writeToFile(this.logFile, formattedMessage);
    }
  }
}

// Create a singleton instance
const logger = new Logger();

export default logger; 