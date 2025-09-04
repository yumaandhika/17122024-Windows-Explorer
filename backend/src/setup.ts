import Elysia from "elysia";
import config from "./config";
import connection from "./libs/connection";
import { APIError, CustomValidationError } from "./libs/error";
import Logger from "bunyan";

export const setup = (app: Elysia) =>
  app
    .decorate("config", config)
    .decorate("db", connection)
    .decorate(
      "logger",
      new Logger({
        name: config.APP_NAME,
        level: config.LOG_LEVEL as Logger.LogLevel,
      }),
    )
    // .state('config', new Config())
    .error({
      APIError,
      CustomValidationError,
    })
    .onError({ as: "global" }, ({ error, code, set, logger }) => {
      logger.error(error);

      if (code === "VALIDATION") {
        return {
          code,
          title: `Validation Error`,
          source: `${error.validator.Errors(error.value).First().path}:${error.validator.Errors(error.value).First().message}`,
        };
      }
      if (code === "NOT_FOUND") {
        return {
          code,
          title: `Route not found!`,
          source: error,
        };
      }
      if (code === "APIError") {
        set.status = error.httpCode;
        return {
          code: error.httpCode,
          title: error.message,
          source: error.cause,
        };
      }
      if (code === "CustomValidationError") {
        set.status = 422;
        return {
          code: `VALIDATION`,
          title: error.message,
          source: error.source,
        };
      }
    });
