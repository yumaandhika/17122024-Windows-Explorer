export class Config {
  APP_NAME: string;
  APP_PORT: number;
  LOG_LEVEL: string;
  POSTGRES_DB_DIALECT: string;
  POSTGRES_DB_HOST: string;
  POSTGRES_DB_USERNAME: string;
  POSTGRES_DB_PASSWORD: string;
  POSTGRES_DB_DATABASE: string;
  POSTGRES_DB_TIMEZONE: string;
  constructor() {
    this.APP_NAME = `app-name`;
    this.APP_PORT = 3000;
    this.LOG_LEVEL = "info";
    this.POSTGRES_DB_DIALECT = "postgres";
    this.POSTGRES_DB_HOST = "127.0.0.1";
    this.POSTGRES_DB_USERNAME = "postgres";
    this.POSTGRES_DB_PASSWORD = "password";
    this.POSTGRES_DB_DATABASE = "postgres";
    this.POSTGRES_DB_TIMEZONE = "Asia/Jakarta";
    if (process.env.APP_NAME !== undefined && process.env.APP_NAME !== null) {
      this.APP_NAME = process.env.APP_NAME;
    }
    if (process.env.APP_PORT !== undefined && process.env.APP_PORT !== null) {
      this.APP_PORT = Number(process.env.APP_PORT);
    }
    if (process.env.LOG_LEVEL !== undefined && process.env.LOG_LEVEL !== null) {
      this.LOG_LEVEL = process.env.LOG_LEVEL;
    }
    if (
      process.env.POSTGRES_DB_DIALECT !== undefined &&
      process.env.POSTGRES_DB_DIALECT !== null
    ) {
      this.POSTGRES_DB_DIALECT = process.env.POSTGRES_DB_DIALECT;
    }
    if (
      process.env.POSTGRES_DB_HOST !== undefined &&
      process.env.POSTGRES_DB_HOST !== null
    ) {
      this.POSTGRES_DB_HOST = process.env.POSTGRES_DB_HOST;
    }
    if (
      process.env.POSTGRES_DB_USERNAME !== undefined &&
      process.env.POSTGRES_DB_USERNAME !== null
    ) {
      this.POSTGRES_DB_USERNAME = process.env.POSTGRES_DB_USERNAME;
    }
    if (
      process.env.POSTGRES_DB_PASSWORD !== undefined &&
      process.env.POSTGRES_DB_PASSWORD !== null
    ) {
      this.POSTGRES_DB_PASSWORD = process.env.POSTGRES_DB_PASSWORD;
    }
    if (
      process.env.POSTGRES_DB_DATABASE !== undefined &&
      process.env.POSTGRES_DB_DATABASE !== null
    ) {
      this.POSTGRES_DB_DATABASE = process.env.POSTGRES_DB_DATABASE;
    }
    if (
      process.env.POSTGRES_DB_TIMEZONE !== undefined &&
      process.env.POSTGRES_DB_TIMEZONE !== null
    ) {
      this.POSTGRES_DB_TIMEZONE = process.env.POSTGRES_DB_TIMEZONE;
    }
  }
}

export default new Config();
