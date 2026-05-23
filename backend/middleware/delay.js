function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function delayMiddleware(req, res, next) {
  try {
    let delayMs = Number(req.query.delay) || 0;

    // prevent invalid or huge values
    if (delayMs < 0) delayMs = 0;
    if (delayMs > 10000) delayMs = 10000;

    if (delayMs > 0) {
      await delay(delayMs);
    }

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = delayMiddleware;
