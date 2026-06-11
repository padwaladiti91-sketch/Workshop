const Profile = require("../models/profile");
const mongoose = require("mongoose");

const createProfile = async (req, res) => {
  try {
    const profile = await Profile.create(req.body);

    res.status(201).json({
      message: "Profile saved successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find();

    res.status(200).json(profiles);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    // target id can be passed via query param `id`, otherwise fallback to authenticated user id
    const targetId = req.query && req.query.id ? req.query.id : (req.user && req.user.id);

    if (!targetId) {
      return res.status(400).json({ message: "Target id required in query or authenticated user" });
    }

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({ message: "Invalid target id" });
    }

    const allowedFields = [
      "name",
      "rollNumber",
      "class",
      "department",
      "teacher",
      "phoneNumber",
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields to update" });
    }

    const updatedProfile = await Profile.findByIdAndUpdate(
      targetId,
      { $set: updates },
      { new: true }
    );

    if (!updatedProfile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    return res.status(200).json(updatedProfile);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProfile,
  getProfiles,
  updateProfile,
};