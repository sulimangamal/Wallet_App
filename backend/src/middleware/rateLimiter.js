import ratelimit from "../config/upstash.js";

class RateLimiterMiddleware {
    constructor(ratelimitService) {
        this.ratelimitService = ratelimitService;
        this.handle = this.handle.bind(this);
    }

    async handle(req, res, next) {
        try {
            // In a real application you would prefer a user-specific key.
            const { success } = await this.ratelimitService.limit("My-rate-limit");

            if (!success) {
                return res.status(429).json({
                    message: "Too many request,please try again later"
                });
            }

            next();
        } catch (error) {
            console.log("Rate limit error", error);
            next(error);
        }
    }
}

const rateLimiterMiddleware = new RateLimiterMiddleware(ratelimit);

export default rateLimiterMiddleware.handle;
