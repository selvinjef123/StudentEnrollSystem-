using Enrollora.Api.Models;

namespace Enrollora.Api.Tests;

public class StudentTests
{
    [Fact]
    public void NewStudent_IsPendingAndHasEmptyEnrollmentCollection()
    {
        var student = new Student();

        Assert.Equal(StudentStatus.Pending, student.Status);
        Assert.Empty(student.Enrollments);
    }

    [Fact]
    public void NewStudent_HasDefaultProfileValues()
    {
        var student = new Student();

        Assert.Equal(string.Empty, student.Name);
        Assert.Equal(string.Empty, student.Email);
        Assert.Null(student.ReviewedAt);
    }
}
