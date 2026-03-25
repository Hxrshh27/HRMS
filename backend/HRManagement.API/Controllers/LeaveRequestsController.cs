using HRManagement.Core.DTOs;
using HRManagement.Core.Interfaces;
using HRManagement.Core.Models;
using Microsoft.AspNetCore.Mvc;

namespace HRManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeaveRequestsController : ControllerBase
    {
        private readonly ILeaveRequestService _service;

        public LeaveRequestsController(ILeaveRequestService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetLeaveRequests()
        {
            var leaves = await _service.GetAllLeaveRequestsAsync();

            var result = leaves.Select(l => new
            {
                l.LeaveRequestId,
                l.EmployeeId,
                EmployeeName = l.Employee != null
                    ? l.Employee.FirstName + " " + l.Employee.LastName
                    : "",
                l.LeaveType,
                l.StartDate,
                l.EndDate,
                l.TotalDays,
                l.Reason,
                l.Status,
                l.AppliedDate,
                l.ApprovedBy,
                l.ApprovedDate
            });

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> ApplyLeave([FromBody] LeaveRequestCreateDto dto)
        {
            var leaveRequest = new LeaveRequest
            {
                EmployeeId = dto.EmployeeId,
                LeaveType = dto.LeaveType,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                TotalDays = dto.TotalDays,
                Reason = dto.Reason,
                Status = "Pending",
                AppliedDate = DateTime.Now
            };

            await _service.ApplyLeaveAsync(leaveRequest);
            return Ok(new { message = "Leave applied successfully" });
        }

        [HttpPut("approve/{id}")]
        public async Task<IActionResult> ApproveLeave(int id)
        {
            await _service.ApproveLeaveAsync(id, "HR");
            return Ok(new { message = "Leave approved successfully" });
        }

        [HttpPut("reject/{id}")]
        public async Task<IActionResult> RejectLeave(int id)
        {
            await _service.RejectLeaveAsync(id, "HR");
            return Ok(new { message = "Leave rejected successfully" });
        }
    }
}