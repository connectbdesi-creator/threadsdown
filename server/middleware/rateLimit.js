'use strict';

const { rateLimit, ipKeyGenerator } = require('express-rate-limit');

const tooMany = (req, res) => {
  res.status(429).json({
    success: false,
    error: 'Too many requests. Please wait a moment and try again.'
  });
};

// Behind Cloudflare, req.ip is a Cloudflare edge address shared by many
// visitors, so limits would hit everyone at once. Cloudflare sends the real
// visitor address in CF-Connecting-IP; use it when present.
const clientKey = (req) => {
  const cf = req.headers['cf-connecting-ip'];
  const ip = typeof cf === 'string' && cf.length > 0 && cf.length <= 45 ? cf : req.ip;
  // ipKeyGenerator groups IPv6 addresses by subnet so one visitor cannot
  // dodge the limit by rotating through addresses in their own block.
  return ipKeyGenerator(ip || '');
};

const baseOpts = {
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientKey,
  handler: tooMany
};

const infoLimiter = rateLimit({
  ...baseOpts,
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_INFO_MS, 10) || 60_000,
  limit: parseInt(process.env.RATE_LIMIT_MAX_INFO, 10) || 15
});

const downloadLimiter = rateLimit({
  ...baseOpts,
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_DOWNLOAD_MS, 10) || 600_000,
  limit: parseInt(process.env.RATE_LIMIT_MAX_DOWNLOAD, 10) || 10
});

const zipLimiter = rateLimit({
  ...baseOpts,
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_DOWNLOAD_MS, 10) || 600_000,
  limit: parseInt(process.env.RATE_LIMIT_MAX_ZIP, 10) || 3
});

module.exports = { infoLimiter, downloadLimiter, zipLimiter };
