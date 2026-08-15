const { error } = require("../utils/response");

function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return error(res, {
      code: 401,
      message: "Belum login / session tidak valid",
    });
  }
  next();
}

module.exports = { requireAuth };
