using System.ComponentModel.DataAnnotations;
using Enrollora.Api.DTOs;

namespace Enrollora.Api.Tests;

public class SaveCourseRequestTests
{
    [Fact]
    public void ValidCourseRequest_PassesValidation()
    {
        var request = new SaveCourseRequest
        {
            CourseName = "Introduction to Computing",
            Duration = "12 weeks",
            Fees = 250m,
            Capacity = 25
        };

        var results = new List<ValidationResult>();
        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.True(isValid);
        Assert.Empty(results);
    }

    [Fact]
    public void InvalidCourseRequest_FailsValidation()
    {
        var request = new SaveCourseRequest
        {
            CourseName = "",
            Duration = "12 weeks",
            Fees = -1m,
            Capacity = 0
        };

        var results = new List<ValidationResult>();
        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.False(isValid);
        Assert.NotEmpty(results);
    }
}
