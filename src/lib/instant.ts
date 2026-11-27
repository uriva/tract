import { init } from "@instantdb/react";
import schema from "../../instant.schema";

const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID?.trim()!;

const db = init({
  appId: APP_ID,
  schema,
  apiURI: "https://api.instantdb.uriv.me",
  websocketURI: "wss://api.instantdb.uriv.me/runtime/session",
});

export default db;
