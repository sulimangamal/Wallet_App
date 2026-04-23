import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';
import "dotenv/config";

class UpstashRateLimiter {
    constructor() {
        this.ratelimit = new Ratelimit({
            redis: Redis.fromEnv(),
            limiter: Ratelimit.slidingWindow(100, "60 s"),
        });
    }

    async limit(identifier) {
        return this.ratelimit.limit(identifier);
    }
}

const upstashRateLimiter = new UpstashRateLimiter();

export default upstashRateLimiter;
