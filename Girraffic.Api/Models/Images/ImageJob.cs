namespace Girraffic.Api.Models.Images;

public class ImageJob
{
    public Guid Id { get; set; }
    public Guid ProjectId { get; set; }
    public Guid UserId { get; set; }
    public Guid? ProjectTemplateId { get; set; }
    public string? Modifications { get; set; } // stored as JSON text
    public int Width { get; set; }
    public int Height { get; set; }
    public string OutputType { get; set; } = "png";
    public string Status { get; set; } = "queued";
    public string? ImageUrl { get; set; }
    public string? BullmqJobId { get; set; }
    public string? ErrorMessage { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
