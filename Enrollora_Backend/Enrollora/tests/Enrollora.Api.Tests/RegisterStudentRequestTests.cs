using System.ComponentModel.DataAnnotations;
using Enrollora.Api.DTOs;

namespace Enrollora.Api.Tests;

public class RegisterStudentRequestTests
{
    [Fact]
    public void ValidRegistrationRequest_PassesValidation()
    {
        var request = new RegisterStudentRequest
        {
            Name = "Alex Student",
            Email = "alex@example.com",
            Password = "SecurePass123",
            Department = "Computer Science",
            Age = 20,
            CGPA = 8.5m
        };
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.True(isValid);
        Assert.Empty(results);
    }

    [Fact]
    public void InvalidRegistrationRequest_FailsValidation()
    {
        var request = new RegisterStudentRequest
        {
            Name = "Alex Student",
            Email = "not-an-email",
            Password = "short",
            Department = "Computer Science",
            Age = 16,
            CGPA = 11m
        };
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.False(isValid);
        Assert.NotEmpty(results);
    }
}
