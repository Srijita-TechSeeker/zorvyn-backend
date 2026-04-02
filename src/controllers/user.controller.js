const User = require("../models/user.model");
exports.createUser = async (req, res) => {
    const user = await User.create(req.body);
    res.json(user);
};
exports.getUsers = async (req, res) => {
    const user = await User.find();
    res.json(user);
};
exports.updateUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true});
    res.json(user);
};

