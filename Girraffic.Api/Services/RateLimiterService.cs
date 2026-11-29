using StackExchange.Redis;

namespace Girraffic.Api.Services;

public class RateLimitResult
{
    public bool IsAllowed { get; set; }
    public int Limit { get; set; }
    public int Remaining { get; set; }
    public int RetryAfterSeconds { get; set; }
}

public interface IRateLimiterService
{
    Task<RateLimitResult> CheckRateLimitAsync(string ip, int capacity, double refillRatePerSecond);
}

public class RateLimiterService : IRateLimiterService
{
    private readonly IDatabase _db;
    
    private const string TokenBucketScript = @"
        local tokens_key = KEYS[1]
        local timestamp_key = KEYS[2]
        
        local capacity = tonumber(ARGV[1])
        local refill_rate = tonumber(ARGV[2])
        local now = tonumber(ARGV[3])
        local requested = 1
        
        local fill_time = capacity / refill_rate
        local ttl = math.floor(fill_time * 2)
        if ttl < 60 then
            ttl = 60
        end
        
        local last_tokens = tonumber(redis.call('get', tokens_key))
        if last_tokens == nil then
            last_tokens = capacity
        end
        
        local last_refreshed = tonumber(redis.call('get', timestamp_key))
        if last_refreshed == nil then
            last_refreshed = now
        end
        
        local delta = math.max(0, now - last_refreshed)
        local filled_tokens = math.min(capacity, last_tokens + (delta * refill_rate))
        
        local allowed = filled_tokens >= requested
        local new_tokens = filled_tokens
        if allowed then
            new_tokens = filled_tokens - requested
        end
        
        redis.call('setex', tokens_key, ttl, new_tokens)
        redis.call('setex', timestamp_key, ttl, now)
        
        return { allowed and 1 or 0, new_tokens }
    ";

    public RateLimiterService(IConnectionMultiplexer redis)
    {
        _db = redis.GetDatabase();
    }

    public async Task<RateLimitResult> CheckRateLimitAsync(string ip, int capacity, double refillRatePerSecond)
    {
        var tokensKey = $"girraffic:rl:{ip}:tokens";
        var timestampKey = $"girraffic:rl:{ip}:last_refill";
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() / 1000.0;

        var scriptResult = await _db.ScriptEvaluateAsync(
            TokenBucketScript,
            new RedisKey[] { tokensKey, timestampKey },
            new RedisValue[] { capacity, refillRatePerSecond, now }
        );

        var result = (RedisResult[]?)scriptResult;
        if (result == null || result.Length < 2)
        {
            return new RateLimitResult { IsAllowed = true, Limit = capacity, Remaining = capacity };
        }

        var isAllowed = (int)result[0] == 1;
        var remaining = (int)(double)result[1];
        
        var retryAfter = 0;
        if (!isAllowed)
        {
            retryAfter = (int)Math.Ceiling(1.0 / refillRatePerSecond);
        }

        return new RateLimitResult
        {
            IsAllowed = isAllowed,
            Limit = capacity,
            Remaining = remaining,
            RetryAfterSeconds = retryAfter
        };
    }
}
