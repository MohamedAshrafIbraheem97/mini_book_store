import { getDB } from "../../config/database.js";

export const create = async (body) => {
  return await getDB().collection("logs").insertOne(body);
};
