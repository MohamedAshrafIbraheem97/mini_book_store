import { MongoClient } from "mongodb";
const uri = process.env.DB_URI;
export const client = new MongoClient(uri);
export async function bootstrapDB(app, port) {
  // Replace the uri string with your connection string
  try {
    client.connect();
    console.log("Connected to database");

    app.listen(port, () => console.log(`App listening on port ${port}!`));
  } catch (error) {
    console.error("An error happend", error);
  }
}

export function getDB() {
  return client.db(process.env.DB_NAME);
}
