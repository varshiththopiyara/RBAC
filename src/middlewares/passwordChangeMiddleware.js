
const passwordChangeMiddleware = (req, res, next) => {
  if (req.user && req.user.mustChangePassword) {
    return res.status(403).json({
      success: false,
      mustChangePassword: true,
      message: "Please change your temporary password before accessing this resource",
    });
  }

  next();
};

module.exports = passwordChangeMiddleware;
