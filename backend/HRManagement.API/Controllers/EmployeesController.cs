using HRManagement.Core.DTOs;
using HRManagement.Core.Models;
using HRManagement.Infrastructure.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HRManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeesController : ControllerBase
    {
        private readonly HRDbContext _context;

        public EmployeesController(HRDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetEmployees()
        {
            var employees = await _context.Employees
                .Include(e => e.Department)
                .Select(e => new
                {
                    e.EmployeeId,
                    e.FirstName,
                    e.LastName,
                    e.Email,
                    e.Phone,
                    e.JoinDate,
                    e.Designation,
                    e.Salary,
                    e.LeaveBalance,
                    e.DepartmentId,
                    DepartmentName = e.Department != null ? e.Department.DepartmentName : "",
                    e.IsActive,
                    e.CreatedAt
                })
                .ToListAsync();

            return Ok(employees);
        }

        [HttpPost]
        public async Task<IActionResult> AddEmployee([FromBody] EmployeeCreateDto dto)
        {
            if (dto == null)
                return BadRequest(new { message = "Invalid employee data" });

            var departmentExists = await _context.Departments.AnyAsync(d => d.DepartmentId == dto.DepartmentId);
            if (!departmentExists)
                return BadRequest(new { message = "Invalid department" });

            var emailExists = await _context.Employees.AnyAsync(e => e.Email == dto.Email);
            if (emailExists)
                return BadRequest(new { message = "Email already exists" });

            var employee = new Employee
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Phone = dto.Phone,
                JoinDate = dto.JoinDate,
                DepartmentId = dto.DepartmentId,
                Designation = dto.Designation,
                Salary = dto.Salary,
                LeaveBalance = dto.LeaveBalance <= 0 ? 20 : dto.LeaveBalance,
                IsActive = true,
                CreatedAt = DateTime.Now
            };

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Employee added successfully" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEmployee(int id, [FromBody] EmployeeUpdateDto dto)
        {
            var employee = await _context.Employees.FirstOrDefaultAsync(e => e.EmployeeId == id);

            if (employee == null)
                return NotFound(new { message = "Employee not found" });

            employee.FirstName = dto.FirstName;
            employee.LastName = dto.LastName;
            employee.Email = dto.Email;
            employee.Phone = dto.Phone;
            employee.JoinDate = dto.JoinDate;
            employee.DepartmentId = dto.DepartmentId;
            employee.Designation = dto.Designation;
            employee.Salary = dto.Salary;
            employee.LeaveBalance = dto.LeaveBalance;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Employee updated successfully" });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEmployee(int id, [FromBody] DeleteEmployeeRequest request)
        {
            if (request == null || request.Password != "delete")
                return BadRequest(new { message = "Invalid delete password" });

            var employee = await _context.Employees.FirstOrDefaultAsync(e => e.EmployeeId == id);
            if (employee == null)
                return NotFound(new { message = "Employee not found" });

            var leaveRequests = await _context.LeaveRequests
                .Where(l => l.EmployeeId == id)
                .ToListAsync();

            if (leaveRequests.Any())
                _context.LeaveRequests.RemoveRange(leaveRequests);

            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.EmployeeId == id);

            if (user != null)
                _context.Users.Remove(user);

            _context.Employees.Remove(employee);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Employee deleted successfully" });
        }
    }
}