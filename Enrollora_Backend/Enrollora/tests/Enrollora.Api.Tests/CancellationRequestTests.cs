using System.ComponentModel.DataAnnotations;
using Enrollora.Api.Models;

namespace Enrollora.Api.Tests;

public class CancellationRequestTests
{
    [Fact]
    public void NewRequest_IsPendingAndHasRequestTimestamp()
    {
        var beforeCreation = DateTime.UtcNow;
        var request = new CancellationRequest();
        var afterCreation = DateTime.UtcNow;

        Assert.Equal(CancellationStatus.Pending, request.Status);
        Assert.InRange(request.RequestedAt, beforeCreation, afterCreation);
        Assert.Null(request.ReviewedAt);
    }

    [Fact]
    public void RequestWithLongReason_FailsValidation()
    {
        var request = new CancellationRequest { Reason = new string('R', 1001) };
        var results = new List<ValidationResult>();
        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.False(isValid);
        Assert.NotEmpty(results);
    }
}
