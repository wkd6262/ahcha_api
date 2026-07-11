import { createLogger, format, transports } from 'winston';
import 'winston-daily-rotate-file';
import configData from '../config';

const transportsList = [];

transportsList.push(
  new transports.DailyRotateFile({
    level: 'http',
    filename: 'log/' + configData.name + '/%DATE%-system_http.log',
    zippedArchive: true,
    datePattern: 'YYYY-MM-DD',
    maxSize: '20m',
    maxFiles: '10d',
  })
);

transportsList.push(
  new transports.DailyRotateFile({
    level: 'info',
    filename: 'log/' + configData.name + '/%DATE%-system.log',
    zippedArchive: true,
    datePattern: 'YYYY-MM-DD',
    maxSize: '20m',
    maxFiles: '10d',
  })
);

transportsList.push(
  new transports.DailyRotateFile({
    level: 'error',
    filename: 'log/' + configData.name + '/%DATE%-system_error.log',
    zippedArchive: true,
    datePattern: 'YYYY-MM-DD',
    maxSize: '20m',
    maxFiles: '10d',
  })
);

if (process.env.NODE_ENV !== 'production') {
  transportsList.push(
    new transports.Console({
      format: format.combine(format.colorize(), format.simple()),
    })
  );
}

const Logger = createLogger({
  level: configData.logs.level || 'info',
  levels: {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    debug: 4,
  },
  format: format.combine(
    format.timestamp({
      format: 'YYYY-MM-DD HH:mm:ss',
    }),
    format.printf((info) => `${info.timestamp} ${info.level}: ${info.message}`)
  ),
  transports: transportsList,
});

export default Logger;
