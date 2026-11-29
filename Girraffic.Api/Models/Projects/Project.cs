namespace Girraffic.Api.Models.Projects;

public class Project
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Joined from api_keys — populated when querying with JOIN
    public string? KeyPreview { get; set; }
}
