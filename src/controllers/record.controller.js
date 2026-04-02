const Record = require("../models/record.model");

// CREATE
exports.createRecord = async (req, res) => {
  const record = await Record.create(req.body);
  res.json(record);
};

// GET ALL + FILTER
exports.getRecords = async (req, res) => {
  const { type, category } = req.query;

  let filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;

  const records = await Record.find(filter);
  res.json(records);
};

// UPDATE
exports.updateRecord = async (req, res) => {
  const record = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(record);
};

// DELETE
exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};