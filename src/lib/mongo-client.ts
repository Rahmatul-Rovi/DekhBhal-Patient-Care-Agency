import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI .env.local এ দাও");

declare global {
  // eslint-disable-next-line no-var
  var _dkbMongoClient: MongoClient | undefined;
}

export const client = global._dkbMongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  global._dkbMongoClient = client;
}

export const db = client.db();