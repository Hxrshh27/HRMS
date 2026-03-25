namespace HRManagement.Core.Models
{
    public class LeaveRequest
    {
        public int LeaveRequestId { get; set; }
        public int EmployeeId { get; set; }
        public string LeaveType { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int TotalDays { get; set; }
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending";
        public DateTime AppliedDate { get; set; } = DateTime.Now;

        
        public string? ApprovedBy { get; set; }
        public DateTime? ApprovedDate { get; set; }

        public Employee? Employee { get; set; }
    }
}