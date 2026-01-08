const buildKeyFromQuery = (req) => {
  const baseKey = "groups";

  const query = Object.keys(req.query)
    .sort()
    .map(
      (key) => `${key}:${req.query[key]}`
    )
    .join("|");

  return query ? `${baseKey}:${query}` : baseKey;
};


module.exports= {buildKeyFromQuery}