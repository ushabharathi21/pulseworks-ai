
const Activity = require("../models/Activity");

// Get authenticated user's activity feed
const getActivities = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 20)
    );

    const skip = (page - 1) * limit;

    const filter = { user: req.user._id };

    const [activities, total] = await Promise.all([
      Activity.find(filter)
        .populate("user", "name email role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Activity.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Activity feed fetched successfully",
      data: activities,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getActivities,
};
