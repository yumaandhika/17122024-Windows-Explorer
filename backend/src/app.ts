import { Elysia } from "elysia";
import swagger from "@elysiajs/swagger";
import { itemsPlugin } from "./modules/items";
import { setup } from "./setup";
import { cors } from "@elysiajs/cors";

export const app = new Elysia()
  .use(setup)
  .use(itemsPlugin)
  .use(cors())
  .use(swagger(
    {
      documentation: {
        info: {
          title: 'Explorer Infomedia | API Documentation',
          version: '1.0.0'
        }
      }
    }
  ))
