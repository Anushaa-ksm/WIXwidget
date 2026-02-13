module.exports = (req, res, next) => {
  // TEMP: replace with real JWT later
  req.user = { id: "65f000000000000000000001" };
  next();
};
