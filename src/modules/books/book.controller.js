import * as bookService from "./book.service.js";
export const create = async (req, res) => {
  try {
    const data = await bookService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const createMany = async (req, res) => {
  try {
    const data = await bookService.createMany(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateOne = async (req, res) => {
  try {
    const data = await bookService.updateOne(req.params, req.body);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const findBook = async (req, res) => {
  try {
    const data = await bookService.findBook(req.query);
    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const findBookBetweenYears = async (req, res) => {
  try {
    const data = await bookService.findBooksBetweenYears(req.query);
    if (!data || !data.length)
      return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const findByGenre = async (req, res) => {
  try {
    const data = await bookService.findByGenre(req.query);
    if (!data || !data.length)
      return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const skipLimit = async (req, res) => {
  try {
    const data = await bookService.skipLimit(req.query);
    if (!data || !data.length)
      return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const yearInteger = async (req, res) => {
  try {
    const data = await bookService.yearInteger(req.query);
    if (!data || !data.length)
      return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const excludeGenres = async (req, res) => {
  try {
    const data = await bookService.excludeGenres(req.query);
    if (!data || !data.length)
      return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const deleteBooks = async (req, res) => {
  try {
    const data = await bookService.deleteBooks(req.query);

    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const aggregate1 = async (req, res) => {
  try {
    const data = await bookService.aggregate1(req.query);

    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const aggregate2 = async (req, res) => {
  try {
    const data = await bookService.aggregate2(req.query);

    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const aggregate3 = async (req, res) => {
  try {
    const data = await bookService.aggregate3(req.query);

    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const aggregate4 = async (req, res) => {
  try {
    const data = await bookService.aggregate4(req.query);

    if (!data) return res.status(404).json({ message: "book not found" });

    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
