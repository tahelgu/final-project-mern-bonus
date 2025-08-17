import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  max: 5000, // limit each user/IP to 5000 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    // Prefer authenticated user id; fallback to IP
    return req.user?._id?.toString() || req.ip;
  }
});
