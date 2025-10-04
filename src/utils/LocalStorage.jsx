// data.js
export const employees = [
  {
    id: 1,
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Prepare Sales Report",
        taskDescription: "Compile and analyze sales data for Q1.",
        taskDate: "2025-09-30",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Team Meeting",
        taskDescription: "Weekly sync with the marketing team.",
        taskDate: "2025-10-02",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Client Follow-up",
        taskDescription: "Call clients to confirm project requirements.",
        taskDate: "2025-10-04",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Bug Fixes",
        taskDescription: "Resolve issues in the employee dashboard module.",
        taskDate: "2025-09-29",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review pull requests from junior developers.",
        taskDate: "2025-10-01",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Documentation Update",
        taskDescription: "Update README with deployment steps.",
        taskDate: "2025-10-03",
        active: false,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Backend API Testing",
        taskDescription: "Test authentication and authorization endpoints.",
        taskDate: "2025-10-05",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "UI Design Update",
        taskDescription: "Redesign login page with Tailwind CSS.",
        taskDate: "2025-09-28",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Prototype Demo",
        taskDescription: "Present the updated app prototype to stakeholders.",
        taskDate: "2025-09-30",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Cross-browser Testing",
        taskDescription: "Ensure compatibility with Safari and Edge.",
        taskDate: "2025-10-02",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Database Optimization",
        taskDescription: "Optimize MongoDB queries for faster response.",
        taskDate: "2025-09-29",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Data Backup",
        taskDescription: "Schedule weekly backups for production database.",
        taskDate: "2025-10-01",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Error Log Analysis",
        taskDescription: "Analyze server error logs for recurring issues.",
        taskDate: "2025-10-04",
        active: false,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Security Audit",
        taskDescription: "Check vulnerabilities in authentication system.",
        taskDate: "2025-10-06",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        taskTitle: "Customer Survey",
        taskDescription: "Send satisfaction surveys to 50 customers.",
        taskDate: "2025-09-27",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Training Session",
        taskDescription: "Conduct training for new interns.",
        taskDate: "2025-09-30",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Market Research",
        taskDescription: "Collect competitor product pricing data.",
        taskDate: "2025-10-03",
        active: false,
        newTask: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Project Report",
        taskDescription: "Prepare final report for ongoing project.",
        taskDate: "2025-10-05",
        active: false,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Missed Deadline Task",
        taskDescription: "Complete overdue documentation.",
        taskDate: "2025-09-25",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
];



export const admin = [
  {
    id: 101,
    email: "admin@example.com",
    password: "123"
  }
];


export const  setLocalStorage=()=>{
  localStorage.setItem('employees',JSON.stringify(employees))
  localStorage.setItem('admin',JSON.stringify(admin))

}

export const getLocalStorage=()=>{
  const data=localStorage.getItem('employees')
  console.log(JSON.parse(data))

}