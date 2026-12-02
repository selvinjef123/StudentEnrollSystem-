using System.ComponentModel.DataAnnotations;
using Enrollora.Api.Models;

namespace Enrollora.Api.Tests;

public class CourseTests
{
    [Fact]
    public void NewCourse_IsActiveAndHasEmptyEnrollmentCollection()
    {
        var course = new Course();

        Assert.True(course.IsActive);
        Assert.Empty(course.Enrollments);
    }

    [Fact]
    public void CourseWithLongName_FailsValidation()
    {
        var course = new Course { CourseName = new string('C', 151) };
        var results = new List<ValidationResult>();
        var isValid = Validator.TryValidateObject(
            course, new ValidationContext(course), results, validateAllProperties: true);

        Assert.False(isValid);
        Assert.NotEmpty(results);
    }
}
