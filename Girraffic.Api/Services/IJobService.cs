namespace Girraffic.Api.Services;

public interface IJobService
{
    /// <summary>
    /// Enqueues an image generation job by posting the payload to the TS worker.
    /// Returns the BullMQ job ID assigned by the worker.
    /// </summary>
    Task<string> EnqueueImageJob(object payload);
}
