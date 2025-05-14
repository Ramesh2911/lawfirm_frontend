import React, { useState, useEffect } from "react";
import { 
  Briefcase, 
  MessageCircle, 
  Calendar, 
  Clock, 
  CheckCircle, 
  X, 
  Search, 
  LogOut,
  Filter,
  Folder,
  DollarSign,
  User,
  Phone,
  Mail,
  FileText
} from "lucide-react";

const StatusBadge = ({ status }) => {
  let bgColor, textColor, icon;
  
  switch (status.toLowerCase()) {
    case "pending":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      icon = <Clock className="h-4 w-4 mr-1" />;
      break;
    case "negotiating":
      bgColor = "bg-blue-100";
      textColor = "text-blue-800";
      icon = <MessageCircle className="h-4 w-4 mr-1" />;
      break;
    case "accepted":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      icon = <CheckCircle className="h-4 w-4 mr-1" />;
      break;
    case "rejected":
      bgColor = "bg-red-100";
      textColor = "text-red-800";
      icon = <X className="h-4 w-4 mr-1" />;
      break;
    default:
      bgColor = "bg-gray-100";
      textColor = "text-gray-800";
      icon = <Folder className="h-4 w-4 mr-1" />;
  }
  
  return (
    <span className={`${bgColor} ${textColor} px-2 py-1 rounded-full text-xs flex items-center`}>
      {icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const NegotiationPanel = ({ caseDetails, onSubmit, onCancel }) => {
  const [counterOffer, setCounterOffer] = useState(caseDetails.budget || caseDetails.minPrice || 5000);
  const [message, setMessage] = useState("");
  
  const handleSubmit = () => {
    onSubmit({
      amount: counterOffer,
      message,
      timestamp: new Date().toISOString()
    });
  };
  
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">Respond to Client</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Proposed Fee (₹)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <DollarSign className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              min={0}
              value={counterOffer}
              onChange={(e) => setCounterOffer(Number(e.target.value))}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message to Client
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
            placeholder="Explain your proposal or response..."
          />
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-accent hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Send Response
          </button>
        </div>
      </div>
    </div>
  );
};

const NegotiationHistory = ({ history }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">Negotiation History</h3>
      
      <div className="space-y-4 max-h-64 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No negotiation history yet</p>
        ) : (
          history.map((item, index) => (
            <div key={index} className="bg-white p-3 rounded border border-gray-200">
              <div className="flex justify-between items-start">
                <span className="text-sm font-medium">
                  {item.sender === "lawyer" ? "You" : "Client"}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(item.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="mt-1 text-sm text-gray-700">
                <p className="font-medium">Amount: ₹{item.amount}</p>
                <p className="mt-1">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const AppointmentManagement = ({ caseDetails, onAccept, onReject }) => {
  if (!caseDetails.appointment) {
    return (
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4 text-center">
        <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
        <h3 className="text-lg font-medium text-primary mb-2">No Appointment Requests</h3>
        <p className="text-gray-500">
          The client hasn't requested an appointment yet.
        </p>
      </div>
    );
  }
  
  const { appointment } = caseDetails;
  
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-4">
      <h3 className="text-lg font-medium text-primary mb-3">Appointment Request</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Date</p>
          <p className="font-medium">{appointment.date}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Time</p>
          <p className="font-medium">{appointment.time}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Type</p>
          <p className="font-medium capitalize">{appointment.type} Meeting</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Status</p>
          <StatusBadge status={appointment.status} />
        </div>
      </div>
      
      {appointment.notes && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-500">Client Notes</p>
          <p className="bg-white p-2 rounded border border-gray-200 mt-1">
            {appointment.notes}
          </p>
        </div>
      )}
      
      {appointment.status === "pending" && (
        <div className="flex space-x-3">
          <button
            onClick={() => onReject(caseDetails.id)}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Reject
          </button>
          <button
            onClick={() => onAccept(caseDetails.id)}
            className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
          >
            Accept
          </button>
        </div>
      )}
    </div>
  );
};

const CaseFilter = ({ onFilterChange, activeFilter }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => onFilterChange("all")}
        className={`px-3 py-1 rounded-md text-sm ${
          activeFilter === "all" 
            ? "bg-primary text-white" 
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        All Cases
      </button>
      <button
        onClick={() => onFilterChange("pending")}
        className={`px-3 py-1 rounded-md text-sm ${
          activeFilter === "pending" 
            ? "bg-yellow-500 text-white" 
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Pending
      </button>
      <button
        onClick={() => onFilterChange("negotiating")}
        className={`px-3 py-1 rounded-md text-sm ${
          activeFilter === "negotiating" 
            ? "bg-blue-500 text-white" 
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Negotiating
      </button>
      <button
        onClick={() => onFilterChange("accepted")}
        className={`px-3 py-1 rounded-md text-sm ${
          activeFilter === "accepted" 
            ? "bg-green-500 text-white" 
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Accepted
      </button>
    </div>
  );
};

const LawyerDashboard = ({ user, onLogout }) => {
  const [cases, setCases] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [activeCase, setActiveCase] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [showNegotiation, setShowNegotiation] = useState(false);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Load cases from localStorage on component mount
  useEffect(() => {
    loadCases();
  }, []);
  
  // Filter cases whenever filter or search query changes
  useEffect(() => {
    filterCases();
  }, [filter, searchQuery, cases]);
  
  const loadCases = () => {
    // Load all pending cases from localStorage
    const pendingCases = JSON.parse(localStorage.getItem("pendingCases") || "[]");
    setCases(pendingCases);
    
    // Set active case to the first one if none is selected
    if (pendingCases.length > 0 && !activeCase) {
      setActiveCase(pendingCases[0]);
    }
  };
  
  const filterCases = () => {
    let filtered = [...cases];
    
    // Apply status filter
    if (filter !== "all") {
      filtered = filtered.filter(c => 
        (c.status || "pending").toLowerCase() === filter.toLowerCase()
      );
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        (c.fullName || "").toLowerCase().includes(query) ||
        (c.email || "").toLowerCase().includes(query) ||
        (c.caseType || "").toLowerCase().includes(query) ||
        (c.caseDescription || "").toLowerCase().includes(query)
      );
    }
    
    setFilteredCases(filtered);
  };
  
  const handleNegotiationSubmit = (negotiationDetails) => {
    // Add the negotiation to the case history
    const updatedCase = {
      ...activeCase,
      status: "negotiating",
      negotiations: [
        ...(activeCase.negotiations || []),
        {
          ...negotiationDetails,
          sender: "lawyer"
        }
      ]
    };
    
    // Update the cases array
    const updatedCases = cases.map(c => 
      c.id === activeCase.id ? updatedCase : c
    );
    
    // Update state
    setCases(updatedCases);
    setActiveCase(updatedCase);
    setShowNegotiation(false);
    
    // Save to localStorage
    updateLocalStorage(updatedCases);
  };
  
  const handleAppointmentAccept = (caseId) => {
    // Find the case
    const caseItem = cases.find(c => c.id === caseId);
    if (!caseItem || !caseItem.appointment) return;
    
    // Update the appointment status
    const updatedCase = {
      ...caseItem,
      appointment: {
        ...caseItem.appointment,
        status: "accepted"
      }
    };
    
    // Update the cases array
    const updatedCases = cases.map(c => 
      c.id === caseId ? updatedCase : c
    );
    
    // Update state
    setCases(updatedCases);
    if (activeCase && activeCase.id === caseId) {
      setActiveCase(updatedCase);
    }
    
    // Save to localStorage
    updateLocalStorage(updatedCases);
  };
  
  const handleAppointmentReject = (caseId) => {
    // Find the case
    const caseItem = cases.find(c => c.id === caseId);
    if (!caseItem || !caseItem.appointment) return;
    
    // Update the appointment status
    const updatedCase = {
      ...caseItem,
      appointment: {
        ...caseItem.appointment,
        status: "rejected"
      }
    };
    
    // Update the cases array
    const updatedCases = cases.map(c => 
      c.id === caseId ? updatedCase : c
    );
    
    // Update state
    setCases(updatedCases);
    if (activeCase && activeCase.id === caseId) {
      setActiveCase(updatedCase);
    }
    
    // Save to localStorage
    updateLocalStorage(updatedCases);
  };
  
  const updateLocalStorage = (updatedCases) => {
    // Update pendingCases in localStorage
    localStorage.setItem("pendingCases", JSON.stringify(updatedCases));
  };
  
  // If no cases are available
  if (cases.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-xl font-bold text-primary">Lawyer Dashboard</h1>
            <div className="flex items-center">
              <span className="mr-4 text-gray-600">
                Welcome, {user.name || "Lawyer"}
              </span>
              <button
                onClick={onLogout}
                className="flex items-center text-gray-600 hover:text-accent"
              >
                <LogOut className="h-5 w-5 mr-1" />
                Logout
              </button>
            </div>
          </div>
        </header>
        
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
            <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-2">No Cases Found</h2>
            <p className="text-gray-600 mb-6">
              There are no client cases in the system yet. Check back later when clients submit new cases.
            </p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary">Lawyer Dashboard</h1>
          <div className="flex items-center">
            <span className="mr-4 text-gray-600">
              Welcome, {user.name || "Lawyer"}
            </span>
            <button
              onClick={onLogout}
              className="flex items-center text-gray-600 hover:text-accent"
            >
              <LogOut className="h-5 w-5 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex-grow">
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold text-primary">Client Cases</h2>
              <p className="text-gray-600">Manage and respond to client case requests</p>
            </div>
            
            <div className="relative flex items-center">
              <Search className="absolute left-3 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search cases..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-accent focus:border-accent"
              />
            </div>
          </div>
          
          <CaseFilter 
            onFilterChange={setFilter}
            activeFilter={filter}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Case List (Sidebar) */}
          <div className="md:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-4 bg-primary text-white">
              <h2 className="text-lg font-semibold flex items-center">
                <Briefcase className="h-5 w-5 mr-2" />
                Case Requests
              </h2>
            </div>
            
            <div className="overflow-y-auto max-h-[70vh]">
              {filteredCases.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No cases matching your filters
                </div>
              ) : (
                filteredCases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition ${
                      activeCase && activeCase.id === caseItem.id ? "bg-blue-50" : ""
                    }`}
                    onClick={() => {
                      setActiveCase(caseItem);
                      setActiveTab("details");
                      setShowNegotiation(false);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-primary">
                        {caseItem.caseType || "Legal Consultation"}
                      </h3>
                      <StatusBadge status={caseItem.status || "pending"} />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {caseItem.fullName || "Anonymous Client"}
                    </p>
                    <p className="text-sm text-gray-500">
                      Submitted: {new Date(caseItem.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Case Details (Main Content) */}
          <div className="md:col-span-3 bg-white rounded-lg shadow-md overflow-hidden">
            {activeCase ? (
              <>
                <div className="p-4 bg-primary text-white flex justify-between items-center">
                  <h2 className="text-lg font-semibold">
                    {activeCase.caseType || "Legal Consultation"} Details
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setActiveTab("details");
                        setShowNegotiation(false);
                      }}
                      className={`px-3 py-1 text-sm rounded-md transition ${
                        activeTab === "details"
                          ? "bg-white text-primary"
                          : "bg-primary text-white hover:bg-opacity-80"
                      }`}
                    >
                      Details
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("negotiations");
                        setShowNegotiation(false);
                      }}
                      className={`px-3 py-1 text-sm rounded-md transition ${
                        activeTab === "negotiations"
                          ? "bg-white text-primary"
                          : "bg-primary text-white hover:bg-opacity-80"
                      }`}
                    >
                      Negotiations
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("appointment");
                        setShowNegotiation(false);
                      }}
                      className={`px-3 py-1 text-sm rounded-md transition ${
                        activeTab === "appointment"
                          ? "bg-white text-primary"
                          : "bg-primary text-white hover:bg-opacity-80"
                      }`}
                    >
                      Appointment
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  {activeTab === "details" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Client Name</h3>
                          <p className="mt-1 text-primary font-medium flex items-center">
                            <User className="h-4 w-4 mr-1 text-gray-400" />
                            {activeCase.fullName || "Anonymous Client"}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Contact</h3>
                          <p className="mt-1 text-primary flex items-center">
                            <Phone className="h-4 w-4 mr-1 text-gray-400" />
                            {activeCase.phone || "Not provided"}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Email</h3>
                          <p className="mt-1 text-primary flex items-center">
                            <Mail className="h-4 w-4 mr-1 text-gray-400" />
                            {activeCase.email || "Not provided"}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Budget</h3>
                          <p className="mt-1 text-primary font-medium flex items-center">
                            <DollarSign className="h-4 w-4 mr-1 text-gray-400" />
                            ₹{activeCase.budget || activeCase.minPrice || "Not specified"}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Case Type</h3>
                          <p className="mt-1 text-primary font-medium flex items-center">
                            <Folder className="h-4 w-4 mr-1 text-gray-400" />
                            {activeCase.caseType || "Legal Consultation"}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Status</h3>
                          <div className="mt-1">
                            <StatusBadge status={activeCase.status || "pending"} />
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Case Description</h3>
                        <div className="mt-1 text-primary bg-gray-50 p-3 rounded-md flex items-start">
                          <FileText className="h-4 w-4 mr-2 text-gray-400 mt-1" />
                          <p>{activeCase.caseDescription || activeCase.storyLine || "No description provided"}</p>
                        </div>
                      </div>
                      
                      <div className="border-t border-gray-200 pt-4">
                        <h3 className="text-lg font-medium text-primary mb-3">Actions</h3>
                        <div className="flex space-x-4">
                          <button
                            onClick={() => {
                              setShowNegotiation(true);
                              setActiveTab("negotiations");
                            }}
                            className="flex-1 py-2 px-4 border border-accent text-accent rounded-md hover:bg-accent hover:text-white transition duration-300 flex items-center justify-center"
                          >
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Respond to Client
                          </button>
                          <button
                            onClick={() => {
                              // Change status to accepted
                              const updatedCase = {
                                ...activeCase,
                                status: "accepted"
                              };
                              
                              // Update the cases array
                              const updatedCases = cases.map(c => 
                                c.id === activeCase.id ? updatedCase : c
                              );
                              
                              // Update state
                              setCases(updatedCases);
                              setActiveCase(updatedCase);
                              
                              // Save to localStorage
                              updateLocalStorage(updatedCases);
                            }}
                            className="flex-1 py-2 px-4 border border-green-500 text-green-500 rounded-md hover:bg-green-500 hover:text-white transition duration-300 flex items-center justify-center"
                          >
                            <CheckCircle className="mr-2 h-5 w-5" />
                            Accept Case
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "negotiations" && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-medium text-primary">Negotiations</h3>
                        {!showNegotiation && (
                          <button
                            onClick={() => setShowNegotiation(true)}
                            className="px-3 py-1 text-sm bg-accent text-white rounded-md hover:bg-blue-600 transition"
                          >
                            New Response
                          </button>
                        )}
                      </div>
                      
                      {showNegotiation ? (
                        <NegotiationPanel 
                          caseDetails={activeCase}
                          onSubmit={handleNegotiationSubmit}
                          onCancel={() => setShowNegotiation(false)}
                        />
                      ) : (
                        <NegotiationHistory 
                          history={activeCase.negotiations || []}
                        />
                      )}
                    </div>
                  )}
                  
                  {activeTab === "appointment" && (
                    <div>
                      <h3 className="text-lg font-medium text-primary mb-4">Appointment Management</h3>
                      
                      <AppointmentManagement 
                        caseDetails={activeCase}
                        onAccept={handleAppointmentAccept}
                        onReject={handleAppointmentReject}
                      />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="p-6 text-center">
                <h3 className="text-lg font-medium text-gray-700">
                  Select a case from the list to view details
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;
