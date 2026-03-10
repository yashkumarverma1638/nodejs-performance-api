const User = require("../models/userModel");
const redisClient = require("../config/redis");

exports.createUser = async (req, res) => {
  try {

    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      data: user
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsers = async (req, res) => {

  try {

    const cacheKey = "users";

    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log("Serving from Redis cache");
      return res.json(JSON.parse(cachedData));
    }

    const users = await User.find().limit(10).lean();

    await redisClient.set(cacheKey, JSON.stringify(users), {
      EX: 60
    });

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};

exports.createUser = async (req, res) => {
  try {

    const user = await User.create(req.body);

    res.status(201).json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserById = async (req, res) => {

  try {

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};


// Update User
exports.updateUser = async (req, res) => {

  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};


// Delete User
exports.deleteUser = async (req, res) => {

  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};