using Enrollora.Api.DTOs;

namespace Enrollora.Api.Tests;

public class PaginationQueryTests
{
    [Fact]
    public void Normalize_ClampsPageValuesAndNormalizesSortOrder()
    {
        var query = new PaginationQuery
        {
            PageNumber = 0,
            PageSize = 500,
            SortOrder = "DESC"
        };

        query.Normalize();

        Assert.Equal(1, query.PageNumber);
        Assert.Equal(100, query.PageSize);
        Assert.Equal("desc", query.SortOrder);
    }

    [Fact]
    public void Normalize_UsesAscendingForUnknownSortOrder()
    {
        var query = new PaginationQuery { SortOrder = "sideways" };

        query.Normalize();

        Assert.Equal("asc", query.SortOrder);
    }
}
