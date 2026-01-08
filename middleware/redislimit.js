const { getClient } = require("../config/redis.js");

const rateLimit = ({
  timetol = 60,
  maxRequests = 10,
} = {}) => {
  return async (req, res, next) => {
    const client = getClient();

    const identifier = req.user
      ? `user:${req.user.id}`
      : `ip:${req.ip}`;

    const key = `rate:${identifier}`;

    const count = await client.incr(key);

    if (count === 1) {
      await client.expire(key, timetol);
    }

    if (count > maxRequests) {
      return res
        .status(429)
        .json({ message: "Too many requests" });
    }

    next();
  };
};

module.exports = {rateLimit};