using Enrollora.Api.Models;

namespace Enrollora.Api.Tests;

public class EnrollmentTests
{
    [Fact]
    public void NewEnrollment_IsActiveAndHasEmptyCancellationRequests()
    {
        var enrollment = new Enrollment();

        Assert.Equal(EnrollmentStatus.Active, enrollment.Status);
        Assert.Empty(enrollment.CancellationRequests);
    }

    [Fact]
    public void NewEnrollment_HasEnrollmentTimestamp()
    {
        var beforeCreation = DateTime.UtcNow;
        var enrollment = new Enrollment();
        var afterCreation = DateTime.UtcNow;

        Assert.InRange(enrollment.EnrolledAt, beforeCreation, afterCreation);
    }
}
