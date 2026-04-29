import Redis from 'ioredis';
import config from './env.js';

const redis = new Redis(config.REDIS_URL, {
  maxRetriesPerRequest: 3,
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  lazyConnect: true,
});

redis.on('connect', () => console.log('✓ Redis connected'));
redis.on('error', (err) => console.error('✗ Redis error:', err.message));

export default redis;
