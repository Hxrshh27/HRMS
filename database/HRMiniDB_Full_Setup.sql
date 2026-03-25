USE master;
GO

IF DB_ID('HRMiniDB') IS NOT NULL
BEGIN
    ALTER DATABASE HRMiniDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE HRMiniDB;
END
GO

CREATE DATABASE HRMiniDB;
GO

USE HRMiniDB;
GO

CREATE TABLE Departments
(
    DepartmentId INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentName NVARCHAR(100) NOT NULL,
    DepartmentCode NVARCHAR(20) NOT NULL UNIQUE
);
GO

CREATE TABLE Employees
(
    EmployeeId INT IDENTITY(1,1) PRIMARY KEY,
    FirstName NVARCHAR(50) NOT NULL,
    LastName NVARCHAR(50) NOT NULL,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    Phone NVARCHAR(20) NOT NULL,
    JoinDate DATE NOT NULL,
    DepartmentId INT NOT NULL,
    Designation NVARCHAR(100) NOT NULL,
    Salary DECIMAL(10,2) NOT NULL,
    LeaveBalance INT DEFAULT 20,
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Employees_Departments FOREIGN KEY (DepartmentId)
        REFERENCES Departments(DepartmentId)
);
GO

CREATE TABLE LeaveRequests
(
    LeaveRequestId INT IDENTITY(1,1) PRIMARY KEY,
    EmployeeId INT NOT NULL,
    LeaveType NVARCHAR(50) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    TotalDays INT NOT NULL,
    Reason NVARCHAR(255),
    Status NVARCHAR(20) DEFAULT 'Pending',
    AppliedDate DATETIME DEFAULT GETDATE(),
    ApprovedBy NVARCHAR(100),
    ApprovedDate DATETIME,
    CONSTRAINT FK_LeaveRequests_Employees FOREIGN KEY (EmployeeId)
        REFERENCES Employees(EmployeeId)
);
GO

CREATE TABLE Users
(
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(50) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(100) NOT NULL,
    Role NVARCHAR(50) NOT NULL,
    EmployeeId INT NULL,
    CONSTRAINT FK_Users_Employees FOREIGN KEY (EmployeeId)
        REFERENCES Employees(EmployeeId)
);
GO

INSERT INTO Departments (DepartmentName, DepartmentCode)
VALUES
('Human Resources','HR'),
('Information Technology','IT'),
('Finance','FIN'),
('Marketing','MKT');
GO

INSERT INTO Employees
(FirstName, LastName, Email, Phone, JoinDate, DepartmentId, Designation, Salary, LeaveBalance, IsActive)
VALUES
('Harsh','Patel','harsh1@company.com','9876543210','2024-01-10',2,'Software Developer',45000,18,1),
('Jenish','Patel','jenish1@company.com','9876543211','2023-09-15',1,'HR Executive',35000,20,1),
('Riya','Shah','riya1@company.com','9876543212','2022-06-20',3,'Accountant',40000,15,1),
('Priya','Mehta','priya1@company.com','9876543213','2024-03-05',4,'Marketing Analyst',38000,12,1);
GO

INSERT INTO LeaveRequests
(EmployeeId, LeaveType, StartDate, EndDate, TotalDays, Reason, Status, AppliedDate, ApprovedBy, ApprovedDate)
VALUES
(1,'Sick Leave','2026-03-01','2026-03-02',2,'Fever','Approved',GETDATE(),'Admin',GETDATE()),
(2,'Casual Leave','2026-03-10','2026-03-10',1,'Personal Work','Pending',GETDATE(),NULL,NULL),
(3,'Paid Leave','2026-03-15','2026-03-17',3,'Family Function','Approved',GETDATE(),'Admin',GETDATE()),
(4,'Sick Leave','2026-03-20','2026-03-21',2,'Medical Check','Rejected',GETDATE(),'Admin',GETDATE());
GO

INSERT INTO Users (Username, PasswordHash, Role, EmployeeId)
VALUES
('admin','admin123','Admin',NULL),
('harsh','harsh123','Employee',1),
('jenish','jenish123','HR',2),
('riya','riya123','Employee',3),
('priya','priya123','Employee',4);
GO

CREATE VIEW vw_EmployeeDept
AS
SELECT
    e.EmployeeId,
    e.FirstName,
    e.LastName,
    e.FirstName + ' ' + e.LastName AS FullName,
    e.Email,
    e.Phone,
    e.JoinDate,
    e.Designation,
    e.Salary,
    e.LeaveBalance,
    e.IsActive,
    d.DepartmentName,
    d.DepartmentCode
FROM Employees e
INNER JOIN Departments d
ON e.DepartmentId = d.DepartmentId;
GO

CREATE VIEW vw_LeaveSum
AS
SELECT
    l.LeaveRequestId,
    l.EmployeeId,
    e.FirstName + ' ' + e.LastName AS FullName,
    d.DepartmentName,
    l.LeaveType,
    l.StartDate,
    l.EndDate,
    l.TotalDays,
    l.Reason,
    l.Status,
    l.AppliedDate,
    l.ApprovedBy,
    l.ApprovedDate
FROM LeaveRequests l
INNER JOIN Employees e
ON l.EmployeeId = e.EmployeeId
INNER JOIN Departments d
ON e.DepartmentId = d.DepartmentId;
GO

CREATE PROCEDURE sp_GetEmployees
AS
BEGIN
    SELECT * FROM vw_EmployeeDept;
END
GO

CREATE PROCEDURE sp_GetLeaveRequests
AS
BEGIN
    SELECT * FROM vw_LeaveSum;
END
GO