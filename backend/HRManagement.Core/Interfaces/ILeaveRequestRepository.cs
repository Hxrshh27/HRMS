using HRManagement.Core.Models;

namespace HRManagement.Core.Interfaces
{
    public interface ILeaveRequestRepository
    {
        Task<IEnumerable<LeaveRequest>> GetAllAsync();
        Task<LeaveRequest?> GetByIdAsync(int id);
        Task<IEnumerable<LeaveRequest>> GetByEmployeeIdAsync(int employeeId);
        Task AddAsync(LeaveRequest leaveRequest);
        void Update(LeaveRequest leaveRequest);
        Task SaveChangesAsync();
    }
}