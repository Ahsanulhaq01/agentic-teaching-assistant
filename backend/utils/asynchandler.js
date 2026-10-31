const asynchandler = (requestHandler) => {
  return async (req, res, next) => {
    try {
      await requestHandler(req, res, next);
    } catch (error) {
      res
        .status(Number(error.statusCode) || 500)
        .json({ success: false, message: error.message || 'Internel Server Error' });
    }
  };
};

export { asynchandler };
