const User = require("../models/user");

async function handleGetAllUsers(req, res) {
  const allDBUsers = await User.find({});
  return res.json(allDBUsers);
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Nahi mila Bhaiya" });
  return res.json(user);
}

async function handleUpdateUserByID(req, res) {
  await User.findByIdAndUpdate(req.params.id, { last_name: "Changed" });
  return res.json({ status: "success" });
}

async function handleDeleteUserByID(req, res) {
  await User.findByIdAndDelete(req.params.id);

  return res.json({ status: "success" });
}

async function handleCreateUser(req, res) {
  const body = req.body;

  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.contact
  ) {
    return res.status(404).json({
      msg: "All fields are required..",
    });
  }
  const result = await User.create({
    first_name: body.first_name,
    last_name: body.last_name,
    email: body.email,
    contact: body.contact,
  });
  console.log(result);

  return res.status(201).json({ msg: "Success" });
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserByID,
  handleDeleteUserByID,
  handleCreateUser,
};
