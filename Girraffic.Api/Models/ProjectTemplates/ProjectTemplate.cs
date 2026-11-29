using System.Text.Json;

namespace Girraffic.Api.Models.ProjectTemplates;

public class ProjectTemplate
{
    public Guid Id { get; set; }
    public Guid ProjectId { get; set; }
    public Guid TemplateId { get; set; }
    public string Name { get; set; } = string.Empty;

    // Raw JSONB backing field — mapped by Dapper via column alias
    public string? DefaultModificationsJson { get; set; }

    public JsonElement[]? DefaultModifications
    {
        get
        {
            if (string.IsNullOrWhiteSpace(DefaultModificationsJson)) return [];
            try { return JsonSerializer.Deserialize<JsonElement[]>(DefaultModificationsJson); }
            catch { return []; }
        }
    }

    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // ── Joined fields from templates table (populated by JOIN queries) ──────
    public string? TemplateName { get; set; }
    public string? TemplateSlug { get; set; }
    public string? TemplateThumbnailUrl { get; set; }
    public string? TemplateDescription { get; set; }
    public string? TemplateVariablesJson { get; set; }
    public string? TemplateSizesJson { get; set; }

    public JsonElement[]? TemplateVariables
    {
        get
        {
            if (string.IsNullOrWhiteSpace(TemplateVariablesJson)) return [];
            try { return JsonSerializer.Deserialize<JsonElement[]>(TemplateVariablesJson); }
            catch { return []; }
        }
    }

    public JsonElement[]? TemplateSizes
    {
        get
        {
            if (string.IsNullOrWhiteSpace(TemplateSizesJson)) return [];
            try { return JsonSerializer.Deserialize<JsonElement[]>(TemplateSizesJson); }
            catch { return []; }
        }
    }
}
