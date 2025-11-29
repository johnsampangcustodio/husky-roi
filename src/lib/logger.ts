/**
 * src/lib/logger.ts
 * Standardized logging utility for observability.
 * Wraps console methods to ensure consistent structure for future log ingestion.
 */

type LogLevel = "info" | "warn" | "error" | "debug";

interface LogPayload {
  event: string;
  [key: string]: any;
}

class Logger {
  private log(level: LogLevel, payload: LogPayload) {
    const timestamp = new Date().toISOString();
    const message = JSON.stringify({
      level,
      timestamp,
      ...payload,
    });

    switch (level) {
      case "info":
        console.info(message);
        break;
      case "warn":
        console.warn(message);
        break;
      case "error":
        console.error(message);
        break;
      case "debug":
        if (process.env.NODE_ENV === "development") {
          console.debug(message);
        }
        break;
    }
  }

  info(event: string, data?: object) {
    this.log("info", { event, ...data });
  }

  warn(event: string, data?: object) {
    this.log("warn", { event, ...data });
  }

  error(event: string, error: Error | unknown, data?: object) {
    this.log("error", { event, error: String(error), ...data });
  }
}

export const logger = new Logger();
