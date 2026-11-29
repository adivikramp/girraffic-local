using System.Text.Json;

namespace Girraffic.Api.Models.Templates;

public class Template
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? ThumbnailUrl { get; set; }

    // s3_key: fetched internally for job dispatch, NEVER returned in any API response
    public string S3Key { get; set; } = string.Empty;

    // Backing properties mapped from JSONB database fields
    public string? VariablesJson { get; set; }
    public string? SizesJson { get; set; }

    public string[]? Variables
    {
        get
        {
            if (string.IsNullOrWhiteSpace(VariablesJson)) return Array.Empty<string>();
            try { return JsonSerializer.Deserialize<string[]>(VariablesJson); }
            catch { return Array.Empty<string>(); }
        }
        set => VariablesJson = value != null ? JsonSerializer.Serialize(value) : null;
    }

    public string[]? Sizes
    {
        get
        {
            if (string.IsNullOrWhiteSpace(SizesJson)) return Array.Empty<string>();
            try { return JsonSerializer.Deserialize<string[]>(SizesJson); }
            catch { return Array.Empty<string>(); }
        }
        set => SizesJson = value != null ? JsonSerializer.Serialize(value) : null;
    }

    public string[]? Tags { get; set; }

    public Guid? UserId { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

