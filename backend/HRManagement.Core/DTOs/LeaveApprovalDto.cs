namespace HRManagement.Core.DTOs
{
    // DTO used if you want to pass approval/rejection data later
    public class LeaveApprovalDto
    {
        public int LeaveRequestId { get; set; }

        public string Status { get; set; } = string.Empty;

        public string ApprovedBy { get; set; } = string.Empty;
    }
}