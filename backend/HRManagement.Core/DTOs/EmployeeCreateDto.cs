namespace HRManagement.Core.DTOs
{
    public class EmployeeCreateDto
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public DateTime JoinDate { get; set; }
        public int DepartmentId { get; set; }
        public string Designation { get; set; } = string.Empty;
        public decimal Salary { get; set; }
        public int LeaveBalance { get; set; } = 20;
    }
}