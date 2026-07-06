import { NextFunction, Request, Response } from "express";

interface AttemptWindow {
  count: number;
  resetAt: number;
}

const attempts = new Map<string, AttemptWindow>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

export const authRateLimit = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const current = attempts.get(key);

  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    next();
    return;
  }

  current.count += 1;
  res.setHeader("X-RateLimit-Limit", MAX_ATTEMPTS);
  res.setHeader("X-RateLimit-Remaining", Math.max(0, MAX_ATTEMPTS - current.count));
  res.setHeader("X-RateLimit-Reset", Math.ceil(current.resetAt / 1000));

  if (current.count > MAX_ATTEMPTS) {
    res.setHeader("Retry-After", Math.ceil((current.resetAt - now) / 1000));
    res.status(429).json({
      status: false,
      errorMessage: "Too many authentication attempts. Please try again later.",
      errorCode: "TOO_MANY_REQUESTS",
    });
    return;
  }

  next();
};
