using HRManagement.Core.Interfaces;
using HRManagement.Core.Models;

namespace HRManagement.Core.Services
{
    public class LeaveRequestService : ILeaveRequestService
    {
        private readonly ILeaveRequestRepository _leaveRequestRepository;
        private readonly IEmployeeRepository _employeeRepository;

        public LeaveRequestService(
            ILeaveRequestRepository leaveRequestRepository,
            IEmployeeRepository employeeRepository)
        {
            _leaveRequestRepository = leaveRequestRepository;
            _employeeRepository = employeeRepository;
        }

        public async Task<IEnumerable<LeaveRequest>> GetAllLeaveRequestsAsync()
        {
            return await _leaveRequestRepository.GetAllAsync();
        }

        public async Task<LeaveRequest?> GetLeaveRequestByIdAsync(int id)
        {
            return await _leaveRequestRepository.GetByIdAsync(id);
        }

        public async Task<IEnumerable<LeaveRequest>> GetLeaveRequestsByEmployeeIdAsync(int employeeId)
        {
            return await _leaveRequestRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task ApplyLeaveAsync(LeaveRequest leaveRequest)
        {
            leaveRequest.Status = "Pending";
            leaveRequest.AppliedDate = DateTime.Now;

            await _leaveRequestRepository.AddAsync(leaveRequest);
            await _leaveRequestRepository.SaveChangesAsync();
        }

        public async Task ApproveLeaveAsync(int leaveRequestId, string approvedBy)
        {
            var leaveRequest = await _leaveRequestRepository.GetByIdAsync(leaveRequestId);
            if (leaveRequest == null) return;

            if (leaveRequest.Status == "Approved") return;

            var employee = await _employeeRepository.GetByIdAsync(leaveRequest.EmployeeId);
            if (employee == null) return;

            if (employee.LeaveBalance < leaveRequest.TotalDays)
                throw new Exception("Not enough leave balance");

            employee.LeaveBalance = employee.LeaveBalance - leaveRequest.TotalDays;

            leaveRequest.Status = "Approved";
            leaveRequest.ApprovedBy = approvedBy;
            leaveRequest.ApprovedDate = DateTime.Now;

            _employeeRepository.Update(employee);
            _leaveRequestRepository.Update(leaveRequest);

            await _employeeRepository.SaveChangesAsync();
            await _leaveRequestRepository.SaveChangesAsync();
        }

        public async Task RejectLeaveAsync(int leaveRequestId, string approvedBy)
        {
            var leaveRequest = await _leaveRequestRepository.GetByIdAsync(leaveRequestId);
            if (leaveRequest == null) return;

            leaveRequest.Status = "Rejected";
            leaveRequest.ApprovedBy = approvedBy;
            leaveRequest.ApprovedDate = DateTime.Now;

            _leaveRequestRepository.Update(leaveRequest);
            await _leaveRequestRepository.SaveChangesAsync();
        }
    }
}