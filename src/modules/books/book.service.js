import { getDB } from "../../config/database.js";

export const create = async (body) => {
  return await getDB().collection("books").insertOne(body);
};

export const createMany = async (body) => {
  return await getDB().collection("books").insertMany(body);
};

export const updateOne = async (param, body) => {
  return await getDB()
    .collection("books")
    .findOneAndUpdate(
      { title: { $eq: param.bookName } },
      { $set: { year: body.year } },
    );
};
export const findBook = async (query) => {
  return await getDB()
    .collection("books")
    .findOne({ title: { $eq: query.title.toLowerCase() } });
};

export const findBooksBetweenYears = async (query) => {
  return await getDB()
    .collection("books")
    .find({ year: { $gte: Number(query.start), $lte: Number(query.end) } })
    .toArray();
};
export const findByGenre = async (query) => {
  return await getDB()
    .collection("books")
    .find({ genre: query.genre.toLowerCase() })
    .toArray();
};
export const skipLimit = async (query) => {
  return await getDB()
    .collection("books")
    .find()
    .limit(3)
    .skip(2)
    .sort({ year: -1 })
    .toArray();
};
export const yearInteger = async (query) => {
  return await getDB().collection("books").find().sort({ year: 1 }).toArray();
};

export const excludeGenres = async (query) => {
  // Handle missing/empty query parameter safely
  if (!query?.genres) {
    return await getDB().collection("books").find({}).toArray();
  }

  // Split and trim whitespace (e.g., "science, fiction" -> ["science", "fiction"])
  const genresToExclude = query.genres.split(",").map((g) => g.trim());

  return await getDB()
    .collection("books")
    .find({ genre: { $nin: genresToExclude } })
    .toArray();
};

export const deleteBooks = async (query) => {
  return await getDB()
    .collection("books")
    .deleteMany({ year: { $lte: Number(query.year) } });
};
export const aggregate1 = async (query) => {
  return await getDB()
    .collection("books")
    .aggregate([{ $match: { year: { $gte: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
};
export const aggregate2 = async (query) => {
  return await getDB()
    .collection("books")
    .aggregate([
      { $match: { year: { $gte: 2000 } } },
      { $sort: { year: -1 } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
};
export const aggregate3 = async (query) => {
  return await getDB()
    .collection("books")
    .aggregate([
      { $match: { year: { $gte: 2000 } } },
      { $sort: { year: -1 } },
      { $unwind: "$genre" },
    ])
    .toArray();
};
export const aggregate4 = async (query) => {
  return await getDB()
    .collection("logs")
    .aggregate([
      {
        $addFields: {
          bookIdStr: { $toObjectId: "$book_id" },
        },
      },
      {
        $lookup: {
          from: "books",
          localField: "bookIdStr",
          foreignField: "_id",
          as: "book_details",
        },
      },
      {
        $project: {
          _id: 0,
          action: 1,
          "book_details.title": 1,
          "book_details.author": 1,
          "book_details.year": 1,
        },
      },
    ])
    .toArray();
};
