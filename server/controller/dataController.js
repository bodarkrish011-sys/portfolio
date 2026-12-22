import asyncHandler from "../util/asyncHandler.js";
import Data from "../model/dataSchema.js";

export const dataController = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res
      .status(400)
      .json({ message: "Submit after entering all details." });
  }

  const newData = await Data.create({ name, email, subject, message });

  return res
    .status(201)
    .json({ message: "Data submitted successfully.", data: newData });
});
