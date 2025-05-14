// Debug utility to reset localStorage data
// Call this function in the browser console if you encounter login issues
// window.resetLocalStorage()
export const setupDebugUtilities = () => {
  window.resetLocalStorage = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("clients");
    localStorage.removeItem("pendingCases");
    
    console.log("localStorage has been reset. Please refresh the page.");
  };
  
  window.showLocalStorage = () => {
    console.log("Current User:", localStorage.getItem("currentUser"));
    console.log("Clients:", localStorage.getItem("clients"));
    console.log("Pending Cases:", localStorage.getItem("pendingCases"));
  };
  
  window.addTestData = () => {
    // Add test client
    const clients = [
      {
        id: "client1",
        fullName: "John Doe",
        email: "client1@example.com",
        password: "pass123",
        phone: "9876543210",
        registeredAt: new Date().toISOString(),
        cases: []
      }
    ];
    
    // Add test pending cases
    const pendingCases = [
      {
        id: "case1",
        fullName: "Test Client",
        email: "test@example.com",
        phone: "1234567890",
        caseType: "Civil Litigation",
        caseDescription: "Test case description",
        budget: 10000,
        minPrice: 5000,
        status: "pending",
        submittedAt: new Date().toISOString(),
        isLoggedIn: false
      }
    ];
    
    localStorage.setItem("clients", JSON.stringify(clients));
    localStorage.setItem("pendingCases", JSON.stringify(pendingCases));
    
    console.log("Test data has been added. Please refresh the page.");
  };
};
