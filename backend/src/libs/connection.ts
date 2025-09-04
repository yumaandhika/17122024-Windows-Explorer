import { Sequelize } from "sequelize-typescript";
import config from "../config";
import Logger from "bunyan";
import { Item } from "../modules/items/model";

const logger = new Logger({
  name: config.APP_NAME,
  level: config.LOG_LEVEL as Logger.LogLevel,
});

const lgr = (msg: string) => {
  logger.trace(msg);
};

const connection = new Sequelize({
  dialect: "postgres",
  host: config.POSTGRES_DB_HOST,
  username: config.POSTGRES_DB_USERNAME,
  password: config.POSTGRES_DB_PASSWORD,
  database: config.POSTGRES_DB_DATABASE,
  logging: lgr,
  pool: {
    min: 0,
    acquire: 3000,
    idle: 10000,
  },
  dialectOptions: {
    useUTC: false,
  },
  timezone: config.POSTGRES_DB_TIMEZONE,
  models: [
    Item
  ],
  sync: {
    force: false,
    alter: true,
  },
});

export const checkDB = async () => {
  try {
    await connection.authenticate();
    await connection.sync({ alter: true, force: false }); 
    console.table({
      host: config.POSTGRES_DB_HOST,
      username: config.POSTGRES_DB_USERNAME,
      password: config.POSTGRES_DB_PASSWORD,
      database: config.POSTGRES_DB_DATABASE,
    });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
  }
};


export default connection;
