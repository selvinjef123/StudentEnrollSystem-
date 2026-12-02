using System.ComponentModel.DataAnnotations;
using Enrollora.Api.DTOs;

namespace Enrollora.Api.Tests;

public class LoginRequestTests
{
    [Fact]
    public void LoginRequestWithInvalidEmail_FailsValidation()
    {
        var request = new LoginRequest
        {
            Email = "not-an-email",
            Password = "password"
        };
        var results = new List<ValidationResult>();

        var isValid = Validator.TryValidateObject(
            request, new ValidationContext(request), results, validateAllProperties: true);

        Assert.False(isValid);
        Assert.NotEmpty(results);
    }
}
