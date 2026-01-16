const express = require("express");

const {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserByID,
  handleDeleteUserByID,
  handleCreateUser,
} = require("../controllers/user");
const router = express.Router();

router.route("/").get(handleGetAllUsers).post(handleCreateUser);

router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserByID)
  .delete(handleDeleteUserByID);

module.exports = router;
