const employees = [
  {
    id: 1,
    name: "Abhishek",
    email: "emp1@123",
    password: "123",
    taskCount: {
      active: 1,
      completed: 2,
      failed: 0,
      newTask: 1
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create landing page mockup",
        description: "Design a responsive landing page for the product launch.",
        category: "design",
        date: "2025-11-02"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Update company logo",
        description: "Refine the logo to match new brand guidelines.",
        category: "design",
        date: "2025-10-28"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Finalize color palette",
        description: "Create final approved color scheme for marketing materials.",
        category: "design",
        date: "2025-10-25"
      }
    ]
  },
  {
    id: 2,
    name: "Rohit",
    email: "rohitt@example.com",
    password: "123",
    taskCount: {
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 2
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Fix login page bug",
        description: "Resolve 404 issue after login attempt.",
        category: "development",
        date: "2025-11-01"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Integrate API endpoint",
        description: "Add new GET /users endpoint integration.",
        category: "development",
        date: "2025-10-30"
      },
      {
        taskNumber: 3,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Implement dark mode toggle",
        description: "Add frontend support for theme switching.",
        category: "development",
        date: "2025-11-03"
      }
    ]
  },
  {
    id: 3,
    name: "Priya",
    email: "priya@example.com",
    password: "123",
    taskCount: {
      active: 0,
      completed: 2,
      failed: 1,
      newTask: 0
    },
    tasks: [
      {
        taskNumber: 1,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Plan Q4 marketing campaign",
        description: "Brainstorm and outline promotional strategy for Q4.",
        category: "marketing",
        date: "2025-11-02"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Publish blog article",
        description: "Post about new product release on company blog.",
        category: "marketing",
        date: "2025-10-27"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Email campaign draft",
        description: "Campaign draft missed client feedback deadline.",
        category: "marketing",
        date: "2025-10-22"
      }
    ]
  },
  {
    id: 4,
    name: "Anjali",
    email: "anjali@example.com",
    password: "123",
    taskCount: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Perform API regression testing",
        description: "Run automated tests on user management endpoints.",
        category: "testing",
        date: "2025-11-02"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Cross-browser compatibility check",
        description: "Ensure application works properly across browsers.",
        category: "testing",
        date: "2025-10-25"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Performance stress test",
        description: "Missed metrics target for load testing phase.",
        category: "testing",
        date: "2025-10-18"
      }
    ]
  },
  {
    id: 5,
    name: "Vikram",
    email: "vikram@example.com",
    password: "123",
    taskCount: {
      active: 0,
      completed: 1,
      failed: 2,
      newTask: 0
    },
    tasks: [
      {
        taskNumber: 1,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Prepare project documentation",
        description: "Document all API endpoints for internal review.",
        category: "other",
        date: "2025-11-02"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Organize team meeting",
        description: "Schedule and manage weekly sprint meeting.",
        category: "other",
        date: "2025-10-26"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Submit monthly report",
        description: "Failed to submit October progress report on time.",
        category: "other",
        date: "2025-10-20"
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    name: "Rajesh",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
   const employees = JSON.parse(localStorage.getItem('employees'))
   const admin = JSON.parse(localStorage.getItem('admin'))

   return { employees, admin }
}
