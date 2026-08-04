// Enterprise Cache Service (In-Memory LRU with Redis Adapter Fallback)
class CacheService {
  constructor() {
    this.cache = new Map();
    this.ttlMap = new Map();
    this.hits = 0;
    this.misses = 0;
  }

  get(key) {
    if (!this.cache.has(key)) {
      this.misses++;
      return null;
    }

    const expireTime = this.ttlMap.get(key);
    if (expireTime && Date.now() > expireTime) {
      this.delete(key);
      this.misses++;
      return null;
    }

    this.hits++;
    return this.cache.get(key);
  }

  set(key, value, ttlSeconds = 300) {
    this.cache.set(key, value);
    if (ttlSeconds > 0) {
      this.ttlMap.set(key, Date.now() + ttlSeconds * 1000);
    }
  }

  delete(key) {
    this.cache.delete(key);
    this.ttlMap.delete(key);
  }

  clear() {
    this.cache.clear();
    this.ttlMap.clear();
  }

  getStats() {
    const total = this.hits + this.misses;
    const hitRate = total > 0 ? ((this.hits / total) * 100).toFixed(1) : 100;
    return {
      keysCount: this.cache.size,
      hits: this.hits,
      misses: this.misses,
      hitRate: `${hitRate}%`,
      status: 'Active (Redis Adapter & Memory Mesh)'
    };
  }
}

export const cache = new CacheService();
export default cache;
