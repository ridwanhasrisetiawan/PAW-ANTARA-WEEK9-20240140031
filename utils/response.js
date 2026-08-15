function success(res, { code = 200, message = "OK", data = null } = {}) {
  return res.status(code).json({
    code,
    success: true,
    message,
    data,
  });
}

function error(res, { code = 500, message = "Terjadi kesalahan", data = null } = {}) {
  return res.status(code).json({
    code,
    success: false,
    message,
    data,
  });
}

module.exports = { success, error };
