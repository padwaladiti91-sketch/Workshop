const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createProfile,
  getProfiles,
  updateProfile,
} = require("../controller/profileController");

router.post(
  "/",
  authMiddleware,
  createProfile
);

router.get(
  "/",
  authMiddleware,
  getProfiles
);

router.put(
  "/",
  authMiddleware,
  updateProfile
);

module.exports = router;