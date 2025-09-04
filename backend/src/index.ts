import { app } from "./app";
import config from "./config";
import { checkDB } from "./libs/connection";

app.listen(config.APP_PORT || 3000);

checkDB();

console.table({
  1: `🦊 Explorer Api is running at ${app.server?.hostname}:${app.server?.port}`,
  2: `Please see documentation in ${app.server?.hostname}:${app.server?.port}/swagger`,
});