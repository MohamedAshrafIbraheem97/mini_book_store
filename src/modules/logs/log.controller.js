import * as logService from "./log.service.js";

export const create = async (req, res) => {
  try {
    const data = await logService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
