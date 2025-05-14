// Mock user database
const users = {
  clients: [
    {
      username: "client1",
      password: "pass123",
      name: "John Doe",
      email: "client1@example.com",
    },
    {
      username: "client2",
      password: "pass456",
      name: "Jane Smith",
      email: "client2@example.com",
    },
  ],
  lawyers: [
    {
      username: "lawyer1",
      password: "pass123",
      name: "Sarah Johnson",
      specialization: "Corporate Law",
    },
    {
      username: "lawyer2",
      password: "pass456",
      name: "Michael Brown",
      specialization: "Intellectual Property",
    },
  ],
};

// Authentication utility for lawyer login
export const authenticateUser = (username, password, type) => {
  // Add support for lawyer1/lawyer2 directly
  if (type === "lawyer") {
    if (
      (username === "lawyer1" && password === "pass123") ||
      (username === "lawyer2" && password === "pass456")
    ) {
      const lawyer = users.lawyers.find(l => l.username === username);
      return {
        authenticated: true,
        user: lawyer || {
          username,
          name: username === "lawyer1" ? "Sarah Johnson" : "Michael Brown",
          specialization: username === "lawyer1" ? "Corporate Law" : "Intellectual Property",
          type: "lawyer"
        }
      };
    }
  }

  const userGroup = type === "client" ? users.clients : users.lawyers;

  const user = userGroup.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    return {
      authenticated: true,
      user: {
        ...user,
        type,
      },
    };
  }

  return {
    authenticated: false,
    error: "Invalid credentials",
  };
};

// Authentication utility for client login by email
export const authenticateClientByEmail = (email, password) => {
  // Add direct support for test emails
  if (
    (email === "client1@example.com" && password === "pass123") ||
    (email === "client2@example.com" && password === "pass456")
  ) {
    return {
      authenticated: true,
      user: {
        id: Date.now().toString(),
        fullName: email === "client1@example.com" ? "John Doe" : "Jane Smith",
        email: email,
        type: "client"
      }
    };
  }
  
  // Get clients from localStorage
  const clients = JSON.parse(localStorage.getItem("clients") || "[]");
  
  const client = clients.find(
    c => c.email === email && c.password === password
  );
  
  if (client) {
    return {
      authenticated: true,
      user: client,
    };
  }
  
  // Check mock data for fallback
  const mockClient = users.clients.find(
    u => u.email === email && u.password === password
  );
  
  if (mockClient) {
    return {
      authenticated: true,
      user: mockClient,
    };
  }
  
  return {
    authenticated: false,
    error: "Invalid email or password",
  };
};

// Generate mock case details for demonstration
export const generateMockCaseDetails = (user) => {
  const cases = [
    {
      id: "CASE-2024-001",
      client: user.name || user.fullName,
      status: "In Progress",
      type: "Consultation",
      initialConsultation: 5000,
      hourlyRate: 2500,
    },
    {
      id: "CASE-2024-002",
      client: user.name || user.fullName,
      status: "Pending Review",
      type: "Legal Advice",
      initialConsultation: 7500,
      hourlyRate: 3000,
    },
  ];

  return cases[Math.floor(Math.random() * cases.length)];
};
