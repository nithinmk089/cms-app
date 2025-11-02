﻿using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using CMS.API.Models.Models;
using System.Threading.Tasks;
using System.Net;
using Dapper;
using MySql.Data.MySqlClient;
using Microsoft.Extensions.Configuration;
using System.Linq;

namespace CMS.API.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    [Authorize(Roles = "Admin,ContentEditor")]
    public class DashboardController : ControllerBase
    {
        private readonly string _connectionString;

        public DashboardController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("DefaultConnection");
        }

        [HttpGet]
        public async Task<ActionResult<ApiResult<DashboardDto>>> GetDashboardData()
        {
            using var connection = new MySqlConnection(_connectionString);

            var stats = new DashboardStatsDto
            {
                ProductCount = await connection.ExecuteScalarAsync<int>("sp_Product_GetCount", commandType: System.Data.CommandType.StoredProcedure),
                ArticleCount = await connection.ExecuteScalarAsync<int>("sp_BlogArticle_GetCount", commandType: System.Data.CommandType.StoredProcedure),
                UnreadSubmissionCount = await connection.ExecuteScalarAsync<int>("sp_ContactSubmission_GetUnreadCount", commandType: System.Data.CommandType.StoredProcedure)
            };

            var draftArticles = await connection.QueryAsync<RecentItemDto>("sp_BlogArticle_GetRecentDrafts", new { p_Limit = 5 }, commandType: System.Data.CommandType.StoredProcedure);
            var recentSubmissions = await connection.QueryAsync<RecentSubmissionDto>("sp_ContactSubmission_GetRecentUnread", new { p_Limit = 5 }, commandType: System.Data.CommandType.StoredProcedure);

            var dashboardData = new DashboardDto
            {
                Stats = stats,
                RecentDraftArticles = draftArticles.ToList(),
                RecentSubmissions = recentSubmissions.ToList()
            };

            return Ok(new ApiResult<DashboardDto>(dashboardData));
        }
    }
}