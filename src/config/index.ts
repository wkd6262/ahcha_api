import dotenv from 'dotenv';

const envFound = dotenv.config();
if (envFound.error) {
  throw new Error("Couldn't find .env file");
}

export default {
  name: process.env.NAME,
  port: process.env.PORT,
  jwtSecretKey: process.env.JWT_SECRET_KEY,
  logs: {
    level: process.env.LOG_LEVEL,
  },
  serverNumber: process.env.SERVER_NUM,
};
