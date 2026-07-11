import schedule from 'node-schedule';
import config from './config';

export class Scheduler {
  public async start() {
    if (config.serverNumber == '1') {
      schedule.scheduleJob('*/30 * * * *', async () => {
        if (process.env.NODE_ENV !== 'development') {
          // scheduled jobs
        }
      });
    }
  }
}
