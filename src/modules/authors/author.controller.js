import * as authorService from "./author.service.js";
export const create = async (req, res) => {
  try {
    const data = await authorService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
