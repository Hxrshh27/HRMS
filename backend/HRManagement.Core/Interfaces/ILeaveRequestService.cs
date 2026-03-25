using HRManagement.Core.Models;

namespace HRManagement.Core.Interfaces
{
    public interface ILeaveRequestService
    {
        Task<IEnumerable<LeaveRequest>> GetAllLeaveRequestsAsync();
        Task<LeaveRequest?> GetLeaveRequestByIdAsync(int id);
        Task<IEnumerable<LeaveRequest>> GetLeaveRequestsByEmployeeIdAsync(int employeeId);
        Task ApplyLeaveAsync(LeaveRequest leaveRequest);
        Task ApproveLeaveAsync(int leaveRequestId, string approvedBy);
        Task RejectLeaveAsync(int leaveRequestId, string approvedBy);
    }
}