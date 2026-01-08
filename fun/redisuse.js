const  { getClient } = require("../config/redis.js");

const cache = (keyBuilder, ttl = 60) => {
  return async (req, res, next) => {
    const client = getClient();
    const key = keyBuilder(req);

    const cached = await client.get(key);

    if (cached) {
      return res.json({
        source: "cache",
        ...JSON.parse(cached),
      });
    }

    
    const originalJson = res.json.bind(res);

    res.json = async (body) => { 
      await client.setEx(key, ttl, JSON.stringify(body));
      originalJson(body);
    };

    next();
  };
};

module.exports={cache} ;